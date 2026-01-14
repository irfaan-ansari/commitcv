"use client";

import { Button } from "./ui/button";
import { useQueryParams } from "@/hooks/use-query-params";

const year = new Date().getFullYear();

export const GraphRangeSelector = () => {
  const { query, searchParams } = useQueryParams();
  const currentRange = searchParams?.range ?? year;

  const handleClick = (year: string) => {
    query({ set: { range: year.toString() } });
  };

  return (
    <div className="flex p-0.5 gap-0 bg-secondary rounded-md">
      {Array(3)
        .fill(year)
        .map((opt, i, all) => {
          const label = opt + i - (all.length - 1);
          return (
            <Button
              key={i}
              variant="secondary"
              size="xs"
              className={`h-5 text-xs ${
                currentRange == label.toString()
                  ? "bg-background/50 hover:bg-background/50"
                  : ""
              }`}
              onClick={() => handleClick(label.toString())}
            >
              {label}
            </Button>
          );
        })}
    </div>
  );
};
