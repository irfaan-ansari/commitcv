import { SlidingNumber } from "./sliding-number";
import { Skeleton } from "./ui/skeleton";
import { getGithubLanguages } from "@/lib/github";

async function Languages() {
  const res = await getGithubLanguages();

  if (res.error !== null) return;

  return res.data.map(({ id, name, size, color, percentage }) => (
    <div
      key={id}
      className="p-3 bg-card rounded-md border border-border/50 text-card-foreground"
      style={{ "--color": color } as React.CSSProperties}
    >
      <p className="text-xs font-medium mb-2">{name}</p>

      <div className="space-y-1">
        <div className="flex justify-between items-center">
          <span className="text-xs text-muted-foreground font-medium inline-block">
            {size}
          </span>

          <div className="inline-flex text-xs text-muted-foreground font-medium">
            <SlidingNumber
              number={percentage as number}
              className="text-xs text-muted-foreground font-medium inline-block"
            />
            %
          </div>
        </div>

        <div className="bg-secondary h-1 rounded-full mt-auto flex-1 mb-1">
          <div
            className="h-full rounded-full bg-(--color)"
            style={{ width: `${percentage}%` }}
          ></div>
        </div>
      </div>
    </div>
  ));
}

const LanguagesFallback = () => {
  return [...Array(4)].map((_, i) => (
    <Skeleton className="w-28 h-14" key={i} />
  ));
};

export { Languages, LanguagesFallback };
