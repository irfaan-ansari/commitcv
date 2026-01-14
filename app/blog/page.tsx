import Link from "next/link";
import { Suspense } from "react";
import { createMeta } from "@/lib/create-meta";
import { Button } from "@/components/ui/button";
import { IconArrowLeft } from "@tabler/icons-react";
import { BlogFallback, Blogs } from "@/components/blogs";

export const metadata = createMeta({
  title: "Blog",
  description: "Lorem ipsum dolor sit, amet consectetur adipisicing elit.",
  slug: "/projects",
});

const BlogPage = () => {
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
      <h1 className="text-base font-semibold mb-6">Blog</h1>
      <div className="space-y-4">
        <Suspense
          fallback={[...Array(4)].map((_, i) => (
            <BlogFallback key={i} />
          ))}
        >
          <Blogs />
        </Suspense>
      </div>
    </section>
  );
};

export default BlogPage;
