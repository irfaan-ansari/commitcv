import Link from "next/link";
import { Suspense } from "react";
import { createMeta } from "@/lib/create-meta";
import { Button } from "@/components/ui/button";
import { IconArrowLeft } from "@tabler/icons-react";
import { ProjectFallback, Projects } from "@/components/projects";

export const metadata = createMeta({
  title: "Projects",
  description: "Lorem ipsum",
  slug: "/projects",
});

const ProjectsPage = async () => {
  return (
    <section className="pb-6 border-b-0">
      <Button
        size="xs"
        variant="link"
        className="px-0 mb-6"
        nativeButton={false}
        render={
          <Link href="/">
            <IconArrowLeft className="size-3.5" />
            Home
          </Link>
        }
      />
      <h1 className="text-base font-semibold mb-6">Projects</h1>
      <div className="space-y-4">
        <Suspense
          fallback={[...Array(4)].map((_, i) => (
            <ProjectFallback key={i} />
          ))}
        >
          <Projects limit={100} />
        </Suspense>
      </div>
    </section>
  );
};

export default ProjectsPage;
