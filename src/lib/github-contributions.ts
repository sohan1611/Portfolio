// GitHub's contribution calendar, read at build time from the public profile page
// (github.com/users/<name>/contributions). It needs no token, unlike the GraphQL API. If GitHub
// changes that markup, parsing finds no days and the heatmap is simply left out; the build
// never fails because of it.

export type ContributionLevel = 0 | 1 | 2 | 3 | 4;

export interface ContributionDay {
  date: string; // YYYY-MM-DD
  level: ContributionLevel; // GitHub's own quartile, 0 = none
  count: number | null; // null when the tooltip text could not be read
}

export interface ContributionCalendar {
  total: number | null;
  // Columns of seven days, Sunday first. Days before the first or after the last date are null.
  weeks: (ContributionDay | null)[][];
}

export async function getContributionCalendar(username: string): Promise<ContributionCalendar | null> {
  try {
    const response = await fetch(`https://github.com/users/${username}/contributions`, {
      headers: { Accept: "text/html", "User-Agent": "portfolio-build" },
    });
    if (!response.ok) {
      console.error(`GitHub contributions request failed (${response.status}); leaving out the heatmap.`);
      return null;
    }
    const calendar = parseContributionCalendar(await response.text());
    if (!calendar) console.error("GitHub contributions markup was not recognised; leaving out the heatmap.");
    return calendar;
  } catch (error) {
    console.error("Failed to fetch GitHub contributions:", error);
    return null;
  }
}

export function parseContributionCalendar(html: string): ContributionCalendar | null {
  // Each day cell has an id; its tooltip (<tool-tip for="that id">) reads
  // "No contributions on …" or "12 contributions on …".
  const counts = new Map<string, number>();
  for (const [, id, text] of html.matchAll(/<tool-tip\b[^>]*\bfor="([^"]+)"[^>]*>([^<]*)<\/tool-tip>/g)) {
    const label = text.trim();
    const count = /^No contributions/i.test(label) ? 0 : Number.parseInt(label.replace(/,/g, ""), 10);
    if (Number.isFinite(count)) counts.set(id, count);
  }

  const days: ContributionDay[] = [];
  for (const [tag] of html.matchAll(/<td\b[^>]*\bContributionCalendar-day\b[^>]*>/g)) {
    const date = /\bdata-date="(\d{4}-\d{2}-\d{2})"/.exec(tag)?.[1];
    const level = /\bdata-level="([0-4])"/.exec(tag)?.[1];
    const id = /\bid="([^"]+)"/.exec(tag)?.[1];
    if (!date || !level) continue;
    days.push({ date, level: Number(level) as ContributionLevel, count: id ? counts.get(id) ?? null : null });
  }
  if (days.length < 7) return null;

  days.sort((a, b) => a.date.localeCompare(b.date));
  const weeks: (ContributionDay | null)[][] = [];
  let week: (ContributionDay | null)[] = Array(new Date(`${days[0].date}T00:00:00Z`).getUTCDay()).fill(null);
  for (const day of days) {
    week.push(day);
    if (week.length === 7) {
      weeks.push(week);
      week = [];
    }
  }
  if (week.length) weeks.push([...week, ...Array(7 - week.length).fill(null)]);

  const total = /([\d,]+)\s+contributions?\s+in the last year/i.exec(html)?.[1];
  return { total: total ? Number(total.replace(/,/g, "")) : null, weeks };
}
