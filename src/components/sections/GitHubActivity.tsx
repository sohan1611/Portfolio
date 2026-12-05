import { portfolioData, siteCopy } from "@/data/portfolio";
import { formatDate } from "@/lib/format-date";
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
  const data = await getGitHubData();
  const copy = siteCopy.githubActivity;

  return (
    <section id="github" className="page-anchor">
      <Reveal once>
        <SectionHeading action={
          <a href={portfolioData.personal.github} className="action-primary" target="_blank" rel="noopener noreferrer">{copy.profile}</a>
        }>{copy.heading}</SectionHeading>
        {data ? (
          <>
            <p className="py-3 text-sm text-muted-foreground">{copy.repositoryCount(data.user.public_repos)}</p>
            <ul className="divide-y divide-border border-y border-border">
              {data.repos.map((repo: GitHubRepo) => (
                <li key={repo.id} className="grid gap-x-4 py-2 sm:grid-cols-[minmax(0,1fr)_auto]">
                  <a href={repo.html_url} target="_blank" rel="noopener noreferrer" className="row-link inline-flex min-h-11 w-fit items-center break-all">{repo.name}</a>
                  <span className="self-center text-sm text-muted-foreground">
                    {repo.language && `${repo.language} · `}<time dateTime={repo.pushed_at}>{formatDate(repo.pushed_at)}</time>
                  </span>
                  <p className="pb-1 text-sm text-muted-foreground sm:col-span-2">{repo.description}</p>
                </li>
              ))}
            </ul>
          </>
        ) : <p className="py-3 text-muted-foreground">{copy.fallback}</p>}
      </Reveal>
    </section>
  );
}
