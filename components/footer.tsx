import { Suspense } from "react";
import { Stats, StatsFalllack } from "./stats";
import RefreshButton from "./refresh-button";

const Footer = () => {
  return (
    <footer className="px-4">
      <div className="py-4 border-dashed border-t flex gap-2 justify-between items-end">
        <div className="space-y-4">
          <div className="flex flex-wrap gap-6">
            <Suspense fallback={<StatsFalllack />}>
              <Stats />
            </Suspense>
          </div>
          <p className="text-xs text-muted-foreground flex-1">
            Powered by
            <a
              href="https://docs.github.com/en/graphql"
              target="_blank"
              className="font-medium text-foreground ml-1.5"
            >
              GitHub API.
            </a>
          </p>
        </div>
        <RefreshButton />
      </div>
    </footer>
  );
};

export default Footer;
