import { Suspense } from "react";
import { Skeleton } from "./ui/skeleton";
import { cn, formatDate } from "@/lib/utils";

export const FormatDate = ({
  date,
  className,
  skeletonClassName,
}: {
  date: string;
  className?: string;
  skeletonClassName?: string;
}) => {
  return (
    <Suspense
      fallback={<Skeleton className={cn("w-20 h-4", skeletonClassName)} />}
    >
      <Date date={date} className={className} />
    </Suspense>
  );
};

const Date = async ({
  date,
  className,
}: {
  date: string;
  className?: string;
}) => {
  "use cache";

  return (
    <time className={cn("text-xs text-muted-foreground", className)}>
      {formatDate(date)}
    </time>
  );
};
