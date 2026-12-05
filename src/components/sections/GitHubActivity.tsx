import { BookOpen } from "lucide-react";
import { portfolioData, siteCopy } from "@/data/portfolio";
import { formatDate } from "@/lib/format-date";
import { getContributionCalendar } from "@/lib/github-contributions";
import { ContributionHeatmap } from "../ui/ContributionHeatmap";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

interface GitHubRepo {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  // Time of the last push to any branch. GitHub's `updated_at` is not used: it only moves when
  // repository metadata changes (description, topics, stars), so it lags behind real commits.
  pushed_at: string;
}

// How many of the most recently pushed-to repositories to surface.
const RECENT_REPO_COUNT = 4;

// The portfolio's own repository would otherwise dominate this list as it is worked on most often.
const EXCLUDED_REPOS = ["portfolio"];

// Optional. Hosted build machines share IP addresses, and GitHub allows only 60
// unauthenticated API requests per hour per IP, so a build can occasionally be rate-limited
// and fall back to GitHubFallback. Setting GITHUB_TOKEN (a fine-grained token with no extra
// permissions is enough for public data) as a build variable on the Cloudflare Worker
// (Settings > Build > Variables and secrets) lifts that to 5,000 per hour. It is read at build time only and never reaches the browser.
const GITHUB_HEADERS: HeadersInit = {
  Accept: "application/vnd.github+json",
  ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}),
};

async function getGitHubData() {
  try {
    const username = "sohan1611";
    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${username}`, { headers: GITHUB_HEADERS }),
      fetch(`https://api.github.com/users/${username}/repos?sort=pushed&per_page=${RECENT_REPO_COUNT + EXCLUDED_REPOS.length}`, { headers: GITHUB_HEADERS })
    ]);

    if (!userRes.ok || !reposRes.ok) {
      console.error(`GitHub API request failed (user ${userRes.status}, repos ${reposRes.status}); rendering the profile link.`);
      return null;
    }

    const user = await userRes.json();
    const repos = await reposRes.json();

    // The API already returns these sorted by most recent push. The site is a static
    // export, so this snapshot is taken at build time and refreshes on every deploy.
    const recentRepos = repos
      .filter((repo: GitHubRepo) => !EXCLUDED_REPOS.includes(repo.name.toLowerCase()))
      .slice(0, RECENT_REPO_COUNT)
      .map((repo: GitHubRepo) => ({
        ...repo,
        description: repo.description?.trim() || portfolioData.githubRepoDescriptions[repo.name.toLowerCase()] || siteCopy.githubActivity.noDescription,
      }));

    return { user, repos: recentRepos };
  } catch (error) {
    console.error("Failed to fetch GitHub data:", error);
    return null;
  }
}

// The static export awaits this data directly, without a streaming boundary.
export async function GitHubActivity() {
  const [data, calendar] = await Promise.all([getGitHubData(), getContributionCalendar("sohan1611")]);
  const copy = siteCopy.githubActivity;

  return (
    <section id="github" className="page-anchor">
      <Reveal once>
        <SectionHeading action={
          <a href={portfolioData.personal.github} className="action-primary" target="_blank" rel="noopener noreferrer">{copy.profile}</a>
        }>{copy.heading}</SectionHeading>
        {data ? (
          <>
            <div className="mt-5 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="text-lg font-bold">{copy.recentRepositories}</h3>
              <p className="text-sm text-muted-foreground">{copy.repositoryCount(data.user.public_repos)}</p>
            </div>
            {/* The previous site's layout: two columns of cards, each with the repository name,
                a two-line description and its language and last push. */}
            <ul className="mt-4 grid gap-4 md:grid-cols-2">
              {data.repos.map((repo: GitHubRepo) => (
                <li key={repo.id}>
                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex h-full flex-col rounded-md border border-border bg-surface p-5 transition-colors hover:border-primary focus-visible:border-primary"
                  >
                    <span className="flex min-w-0 items-center gap-2">
                      <BookOpen className="size-5 shrink-0 text-muted-foreground transition-colors group-hover:text-primary" aria-hidden="true" />
                      <span className="truncate text-lg font-bold transition-colors group-hover:text-primary">{repo.name}</span>
                    </span>
                    <span title={repo.description ?? undefined} className="mt-3 text-sm text-muted-foreground md:line-clamp-2 md:h-10">{repo.description}</span>
                    <span className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-muted-foreground">
                      {repo.language && (
                        <span className="flex items-center gap-1.5">
                          <span className="size-2 rounded-full bg-accent" aria-hidden="true" />
                          {repo.language}
                        </span>
                      )}
                      <span>{copy.lastUpdated} <time dateTime={repo.pushed_at}>{formatDate(repo.pushed_at)}</time></span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </>
        ) : <p className="py-3 text-muted-foreground">{copy.fallback}</p>}
        {calendar && (
          <div className="mt-10">
            <div className="mb-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="text-lg font-bold">{copy.contributions}</h3>
              {calendar.total !== null && <p className="text-sm text-muted-foreground">{copy.contributionTotal(calendar.total)}</p>}
            </div>
            <ContributionHeatmap calendar={calendar} />
          </div>
        )}
      </Reveal>
    </section>
  );
}
