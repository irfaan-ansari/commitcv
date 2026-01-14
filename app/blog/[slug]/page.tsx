import Link from "next/link";
import { Suspense } from "react";
import { MDX } from "@/components/mdx";
import { createMeta } from "@/lib/create-meta";
import { getPost, getPosts } from "@/lib/blog";
import { Button } from "@/components/ui/button";
import { IconArrowLeft } from "@tabler/icons-react";
import { FormatDate } from "@/components/format-date";

export async function generateMetadata({
  params,
}: {
  params: Promise<Record<string, string>>;
}) {
  const { slug } = await params;

  const post = getPost(slug);

  if (!post) {
    return {};
  }
  const { title, excerpt } = post.data;

  return createMeta({
    title,
    description: excerpt,
    slug,
    type: "article",
  });
}

export const generateStaticParams = () => {
  const posts = getPosts();
  return posts.map((post) => ({ slug: post.data.slug }));
};

export default async function SingleBlog({
  params,
}: {
  params: Promise<Record<string, string>>;
}) {
  return (
    <section className="pb-6">
      <Button
        size="xs"
        variant="link"
        className="px-0 mb-6"
        nativeButton={false}
        render={
          <Link href="/blog">
            <IconArrowLeft className="size-3.5" />
            Blog
          </Link>
        }
      />

      <Suspense fallback="Loading...">
        <BlogContent params={params} />
      </Suspense>
    </section>
  );
}

const BlogContent = async ({
  params,
}: {
  params: Promise<Record<string, string>>;
}) => {
  const { slug } = await params;
  const post = getPost(slug);

  const { title, tags, date, readTime } = post.data;
  return (
    <>
      <div className="border-b border-dashed pb-6">
        <h1 className="text-xl/relaxed font-bold mb-2">{title}</h1>
        <div className="flex gap-2 flex-wrap mb-3">
          {tags.map((tag, i) => (
            <span
              key={tag + i}
              className="py-0.5 text-xs font-medium px-2 rounded bg-secondary"
            >
              {tag}
            </span>
          ))}
        </div>
        <div className="flex gap-2 flex-wrap text-xs text-muted-foreground font-medium items-center mt-auto">
          <FormatDate date={date} />
          <span className="h-4 w-0.5 bg-secondary"></span>
          <span>{readTime}</span>
        </div>
      </div>

      <article className="prose">
        <MDX source={post.content} />
      </article>
    </>
  );
};
