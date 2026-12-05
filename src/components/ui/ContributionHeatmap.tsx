import type { ContributionCalendar, ContributionLevel } from "@/lib/github-contributions";
import { formatDate } from "@/lib/format-date";
import { siteCopy } from "@/data/portfolio";
import { HeatmapTooltip } from "./HeatmapTooltip";

// Level 0 uses the hover surface so empty days stay visible on the canvas; levels 1–4 ramp
// from the copper accent mark (#A96A49) up to the primary copper.
const LEVEL_CLASSES: Record<ContributionLevel, string> = {
  0: "bg-[#252C33]",
  1: "bg-[#4D3529]",
  2: "bg-[#7A4E37]",
  3: "bg-[#A96A49]",
  4: "bg-[#D2A38B]",
};

const monthFormat = new Intl.DateTimeFormat("en-US", { month: "short", timeZone: "UTC" });

// Narrow screens show the most recent weeks only, so each square stays large enough to read.
function weekVisibility(age: number) {
  if (age < 17) return "";
  if (age < 35) return "hidden sm:block";
  return "hidden md:block";
}

// A month name over the first week of each month. A label that would collide with the one
// before it is skipped, as is the partial month the calendar starts in.
function getMonthLabels(weeks: ContributionCalendar["weeks"]) {
  const labels: (string | null)[] = [];
  let lastLabelled = -3;
  weeks.forEach((week, index) => {
    const first = week.find((day) => day !== null);
    const previous = weeks[index - 1]?.find((day) => day !== null);
    const newMonth = first && (!previous || first.date.slice(0, 7) !== previous.date.slice(0, 7));
    const fits = index - lastLabelled >= 3 && !(index === 0 && first && Number(first.date.slice(8)) > 7);
    if (first && newMonth && fits) {
      lastLabelled = index;
      labels.push(monthFormat.format(new Date(`${first.date}T00:00:00Z`)));
    } else {
      labels.push(null);
    }
  });
  return labels;
}

// A grid that flows by column: the first column holds the weekday labels, then each week adds
// a month-label cell and seven day squares. Hidden weeks drop out of the flow entirely.
export function ContributionHeatmap({ calendar }: { calendar: ContributionCalendar }) {
  const copy = siteCopy.githubActivity;
  const { weeks } = calendar;
  const monthLabels = getMonthLabels(weeks);

  return (
    <div>
      <HeatmapTooltip>
        <div
          role="img"
          data-heatmap-grid=""
          aria-label={calendar.total === null ? copy.contributions : copy.contributionTotal(calendar.total)}
          className="grid max-w-[60rem] grid-flow-col grid-cols-[2rem] grid-rows-[1rem_repeat(7,auto)] auto-cols-[minmax(0,1fr)] gap-[3px]"
        >
          <span />
          {copy.weekdayLabels.map((label, index) => (
            <span key={index} className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center font-mono text-[10px] leading-none text-muted-foreground">{label}</span>
            </span>
          ))}
          {weeks.map((week, index) => {
            const visibility = weekVisibility(weeks.length - 1 - index);
            return [
              <span key={`m${index}`} className={`relative ${visibility}`}>
                {monthLabels[index] && (
                  <span className="absolute bottom-0.5 left-0 whitespace-nowrap font-mono text-[10px] leading-none text-muted-foreground">{monthLabels[index]}</span>
                )}
              </span>,
              ...week.map((day, weekday) => day ? (
                <span
                  key={day.date}
                  data-tip={copy.contributionDay(day.count, formatDate(day.date))}
                  className={`aspect-square rounded-[2px] ${LEVEL_CLASSES[day.level]} ${visibility}`}
                />
              ) : <span key={`e${index}-${weekday}`} className={visibility} />),
            ];
          })}
        </div>
      </HeatmapTooltip>
      <div aria-hidden="true" className="mt-3 flex max-w-[60rem] items-center justify-end gap-[3px] font-mono text-[10px] text-muted-foreground">
        <span className="mr-1">{copy.less}</span>
        {([0, 1, 2, 3, 4] as const).map((level) => (
          <span key={level} className={`size-2.5 rounded-[2px] ${LEVEL_CLASSES[level]}`} />
        ))}
        <span className="ml-1">{copy.more}</span>
      </div>
    </div>
  );
}
