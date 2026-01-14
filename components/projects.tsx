import React from "react";
import {
  IconArrowUpRight,
  IconCopy,
  IconStar,
  IconWorld,
} from "@tabler/icons-react";
import { Button } from "./ui/button";
import { Skeleton } from "./ui/skeleton";
import { FormatDate } from "./format-date";
import { GithubRepository } from "@/lib/types";
import { getGithubRepositories } from "@/lib/github";
import { Tooltip, TooltipContent, TooltipTrigger } from "./ui/tooltip";
import { CopyButton } from "./copy-button";

export async function Projects({ limit = 4 }: { limit?: number }) {
  const res = await getGithubRepositories(limit);

  if (res.error !== null) return <div>Null</div>;

  return res.data.viewer.repositories.nodes.map((repo, i) => (
    <ProjectCard repo={repo} key={i} />
  ));
}

export const ProjectCard = ({ repo }: { repo: GithubRepository }) => {
  const {
    name,
    url,
    description,
    languages,
    homepageUrl,
    pushedAt,
    stargazerCount,
  } = repo;

  return (
    <div className="relative p-4 rounded-lg bg-card text-card-foreground border border-border/50">
      <div className="flex gap-2 items-start mb-1">
        <h2 className="text-lg/tight font-bold">{name}</h2>
        <div className="shrink-0 ml-auto space-x-1">
          <Tooltip>
            <TooltipTrigger
              render={
                <Button size="xs" variant="outline">
                  <IconStar className="size-3.5" />
                  {stargazerCount}
                </Button>
              }
            />
            <TooltipContent>Star</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger
              render={
                <CopyButton
                  size="icon-xs"
                  variant="outline"
                  text={`${url}.git`}
                />
              }
            />
            <TooltipContent>Copy URL</TooltipContent>
          </Tooltip>

          {homepageUrl && (
            <Tooltip>
              <TooltipTrigger
                render={
                  <Button size="icon-xs">
                    <IconWorld className="size-3.5" />
                  </Button>
                }
              />

              <TooltipContent>Website</TooltipContent>
            </Tooltip>
          )}
        </div>
      </div>
      <div className="mb-3 space-y-2">
        <div className="inline-flex items-center text-xs text-muted-foreground gap-2">
          Last updated: <FormatDate date={pushedAt} />
        </div>

        {description && (
          <p className="text-muted-foreground whitespace-pre-line leading-normal">
            {description}
          </p>
        )}
      </div>

      {/* languages */}
      <div className="flex gap-2 items-end">
        <div className="flex gap-2 items-center flex-wrap py-0.5 flex-1">
          {languages.edges.map(({ size, node }, i) => (
            <span
              key={node.id}
              className="text-xs font-medium rounded relative bg-secondary px-2 py-0.5 ring-2 ring-(--color)/30"
              style={{ "--color": node.color } as React.CSSProperties}
            >
              {node.name}
            </span>
          ))}
        </div>
        <Button
          size="xs"
          className="shrink-0 px-0.5"
          variant="link"
          nativeButton={false}
          render={
            <a href={url} target="_blank">
              View Project
              <IconArrowUpRight className="size-3.5" />
            </a>
          }
        />
      </div>
    </div>
  );
};

export const ProjectFallback = () => {
  return (
    <div className="rounded-lg relative p-4 border bg-card/50 border-border/50">
      <Skeleton className="h-5 w-3/5" />
      <Skeleton className="h-4 w-4/5 mt-2" />

      <div className="flex gap-2 flex-wrap mt-4">
        {[...Array(2)].map((_, i) => (
          <Skeleton key={i} className="h-4 w-24" />
        ))}
      </div>
    </div>
  );
};
