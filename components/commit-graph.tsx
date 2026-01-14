import { getContributions } from "@/lib/github";
import { ScrollArea, ScrollBar } from "./ui/scroll-area";
import { COLORS, getColor, getYearRange } from "@/lib/utils";
import { Tooltip, TooltipContent, TooltipTrigger } from "./ui/tooltip";

const CELL = 11;
const GAP = 3;
const ROWS = 7;
const WEEKS = 52;
const TOP_OFFSET = 18;
const LEFT_OFFSET = 0;
const CURRENT_YEAR = new Date().getFullYear();
let lastRenderedMonth: null | number = null;

export const CommitGraph = async ({
  searchParams,
}: {
  searchParams: Promise<Record<string, string>>;
}) => {
  const { range } = await searchParams;

  const { from, to } = getYearRange(Number(range) || CURRENT_YEAR);

  const response = await getContributions({ from, to });

  if (response.error !== null) return;

  const data =
    response.data.viewer.contributionsCollection.contributionCalendar.weeks;
  const { totalCommitContributions } =
    response.data.viewer.contributionsCollection;

  return (
    <div className="space-y-2">
      <ScrollArea className="pb-1 relative w-full">
        <ScrollBar
          orientation="horizontal"
          className="data-horizontal:h-1.5 opacity-0"
        />
        <svg
          width={LEFT_OFFSET + WEEKS * (CELL + GAP)}
          height={TOP_OFFSET + ROWS * (CELL + GAP)}
        >
          {/* Month labels */}
          {data.map((week, x) => {
            const day = new Date(week.contributionDays[0].date);
            const month = day.getMonth();
            const label = day.toLocaleString("en-US", {
              month: "short",
            });

            const shouldRenderMonth = month !== lastRenderedMonth;
            if (shouldRenderMonth) lastRenderedMonth = month;

            const skipDays = 7 - week.contributionDays.length;

            return (
              <g key={x}>
                {/* Month label */}
                {shouldRenderMonth && (
                  <text
                    x={LEFT_OFFSET + x * (CELL + GAP)}
                    y={10}
                    fontSize="10"
                    fill="#c9d1d9"
                  >
                    {label}
                  </text>
                )}

                {/* Commit cells */}
                {week.contributionDays.map(({ contributionCount, date }, y) => (
                  <Tooltip key={date}>
                    <TooltipTrigger
                      render={
                        <rect
                          key={date}
                          x={LEFT_OFFSET + x * (CELL + GAP)}
                          y={TOP_OFFSET + (y + skipDays) * (CELL + GAP)}
                          width={CELL}
                          height={CELL}
                          rx="2"
                          fill={getColor(contributionCount)}
                          className="cursor-pointer"
                        />
                      }
                    />

                    <TooltipContent>
                      <div className="text-xs inline-flex gap-1">
                        <strong>{contributionCount}</strong>
                        <span>
                          {contributionCount > 1 ? "activities" : "activity"}
                        </span>
                        <span>on</span>
                        {new Date(date).toLocaleDateString("en-US", {
                          day: "numeric",
                          month: "short",
                        })}
                      </div>
                    </TooltipContent>
                  </Tooltip>
                ))}
              </g>
            );
          })}
        </svg>
      </ScrollArea>
      <div className="flex justify-between items-center text-xs text-muted-foreground">
        <div className="flex gap-2 items-center">
          Less
          <div className="rounded-sm overflow-hidden inline-flex">
            {COLORS.map((color) => (
              <span
                className="size-3"
                key={color}
                style={{ background: color }}
              />
            ))}
          </div>
          More
        </div>
        <div className="flex gap-2">
          <span className="text-foreground font-medium">
            {totalCommitContributions}
          </span>
          <span>activities in</span>
          <span className="text-foreground font-medium">
            {range ?? CURRENT_YEAR}
          </span>
        </div>
      </div>
    </div>
  );
};
