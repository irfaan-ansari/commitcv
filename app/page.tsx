import Link from "next/link";
import { Suspense } from "react";
import { siteConfig } from "@/lib/site.config";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { IconArrowRight } from "@tabler/icons-react";
import { CommitGraph } from "@/components/commit-graph";
import { BlogFallback, Blogs } from "@/components/blogs";
import { Projects, ProjectFallback } from "@/components/projects";
import { Languages, LanguagesFallback } from "@/components/languages";
import { GraphRangeSelector } from "@/components/graph-range-selector";
import { Profile, ProfileFallback, SocialAccount } from "@/components/profile";

const { summary, email } = siteConfig;
export default function Page({
  searchParams,
}: {
  searchParams: Promise<Record<string, string>>;
}) {
  return (
    <>
      {/* Hero */}
      <section className="space-y-3 pb-6">
        {/* profile */}
        <div className="flex gap-3 items-center">
          <Suspense fallback={<ProfileFallback />}>
            <Profile />
          </Suspense>
        </div>

        <p className="whitespace-pre-line leading-normal mt-5">{summary}</p>

        {/* social accounts */}
        <div className="flex gap-2 items-center">
          <Suspense
            fallback={[...Array(3)].map((_, i) => (
              <Skeleton key={i} className="size-8" />
            ))}
          >
            <SocialAccount />
          </Suspense>
        </div>

        {/* cta */}
        <div className="flex gap-3">
          <Button
            size="sm"
            variant="secondary"
            nativeButton={false}
            render={<Link href="#projects">View Projects</Link>}
          />
          <Button
            size="sm"
            nativeButton={false}
            render={<Link href={`mailto:${email}`}>Get in touch</Link>}
          />
        </div>
      </section>

      {/* Activity*/}
      <section id="activity" className="py-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-base font-semibold">Activity</h2>
          <Suspense fallback={<Skeleton className="h-6 w-36" />}>
            <GraphRangeSelector />
          </Suspense>
        </div>
        <Suspense fallback={<Skeleton className="h-28" />}>
          <CommitGraph searchParams={searchParams} />
        </Suspense>
      </section>

      {/* languages */}
      <section className="text-sm py-6" id="languages">
        <h2 className="text-base font-semibold mb-6">Languages</h2>
        <div className="grid grid-cols-3 gap-3">
          <Suspense fallback={<LanguagesFallback />}>
            <Languages />
          </Suspense>
        </div>
      </section>
      {/* Projects */}
      <section className="py-6" id="projects">
        <h2 className="text-base font-semibold mb-6">Latest Projects</h2>
        <div className="space-y-4">
          <Suspense
            fallback={[...Array(2)].map((_, i) => (
              <ProjectFallback key={i} />
            ))}
          >
            <Projects limit={4} />
          </Suspense>
        </div>
        <div className="text-center mt-6">
          <Button
            nativeButton={false}
            size="xs"
            className="h-7"
            render={
              <Link href="/projects">
                View all
                <IconArrowRight className="size-3.5" />
              </Link>
            }
          />
        </div>
      </section>

      {/* blogs */}
      <section className="py-6" id="blogs">
        <h2 className="text-base font-semibold mb-6">Recent Blogs</h2>
        <div className="space-y-4">
          <Suspense
            fallback={[...Array(2)].map((_, i) => (
              <BlogFallback key={i} />
            ))}
          >
            <Blogs limit={3} />
          </Suspense>
        </div>
        <div className="mt-6 text-center">
          <Button
            nativeButton={false}
            size="xs"
            className="h-7"
            render={
              <Link href="/blog">
                View all
                <IconArrowRight className="size-3.5" />
              </Link>
            }
          />
        </div>
      </section>
    </>
  );
}
