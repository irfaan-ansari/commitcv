import { Skeleton } from "./ui/skeleton";
import { getGithubProfile } from "@/lib/github";
import { SlidingNumber } from "./sliding-number";

const STATS_KEYS = ["repositories", "followers", "following", "gists"];

const Stats = async () => {
  const response = await getGithubProfile();
  if (response.error !== null) return;

  const filtered = Object.entries(response.data.viewer)
    .filter(([key]) => STATS_KEYS.includes(key))
    .map(([key, val]) => ({
      label: key,
      value: val.totalCount as number,
    }));

  return filtered.map((stat) => (
    <div key={stat.label} className="space-y-1">
      <div className="font-medium tabular-nums">
        <SlidingNumber number={stat.value} />
      </div>
      <p className="text-xs text-muted-foreground capitalize">{stat.label}</p>
    </div>
  ));
};

const StatsFalllack = () => {
  return (
    <div className="flex items-start gap-2">
      {STATS_KEYS.map((stat) => (
        <div className="space-y-1" key={stat}>
          <Skeleton className="h-4 w-14" />
          <Skeleton className="h-3 w-20" />
        </div>
      ))}
    </div>
  );
};

export { Stats, StatsFalllack };
