import Link from "next/link";
import { Suspense } from "react";
import MobileNav from "./mobile-nav";
import { Skeleton } from "./ui/skeleton";
import { siteConfig } from "@/lib/site.config";
import { getGithubProfile } from "@/lib/github";
import { IconCurrentLocation } from "@tabler/icons-react";
import RefreshButton from "./refresh-button";
import { Icons } from "./icons";

const { username } = siteConfig;
const Header = async () => {
  const { data } = await getGithubProfile();

  return (
    <div className="sticky top-0 z-10 bg-background">
      <div className="relative px-4">
        <header className="border-b border-dashed flex items-center py-4 h-14 gap-2">
          <div className="flex-[1_1_0]">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-primary "
            >
              <Icons.github className="size-4" />
              {data?.viewer.login ?? username}
            </Link>
          </div>

          {/* profile location */}
          <Suspense fallback={<Skeleton className="w-28 h-4 my-2" />}>
            <Location />
          </Suspense>
          <span className="h-5 w-0.5 bg-card"></span>
          <RefreshButton className="w-6 px-0 sm:px-2 sm:w-auto [&>span]:hidden sm:[&>span]:inline" />
          <span className="h-5 w-0.5 bg-card"></span>
          {/* mobile nav */}
          <Suspense fallback={<Skeleton className="size-6" />}>
            <MobileNav />
          </Suspense>
        </header>
      </div>
    </div>
  );
};

const Location = async () => {
  const { data } = await getGithubProfile();

  return (
    <div className="py-2 bg-background flex gap-1.5 max-w-28 items-center text-muted-foreground text-xs">
      <IconCurrentLocation className="size-3.5" />
      <span className="truncate">{data?.viewer.location}</span>
    </div>
  );
};

export { Header, Location };
