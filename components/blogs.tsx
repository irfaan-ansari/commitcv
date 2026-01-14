import Link from "next/link";
import { Button } from "./ui/button";
import { getPosts } from "@/lib/blog";
import { BlogPost } from "@/lib/types";
import { Skeleton } from "./ui/skeleton";
import { FormatDate } from "./format-date";

const Blogs = async ({ limit }: { limit?: number }) => {
  const posts = getPosts(limit);

  return posts.map((blog, i) => <BlogCard key={i} blog={blog} />);
};

const BlogCard = ({ blog }: { blog: BlogPost }) => {
  const { title, date, tags, slug, readTime } = blog.data;

  return (
    <Link
      href={`/blog/${slug}`}
      className="bg-card text-card-foreground block p-4 focus-visible:ring-[3px] focus-visible:ring-ring/30 outline-0 border border-border/50 rounded-lg"
    >
      <h2 className="text-base font-semibold mb-2">{title}</h2>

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
        <Button size="xs" variant="link" className="p-0 ml-auto" tabIndex={-1}>
          Read...
        </Button>
      </div>
    </Link>
  );
};

const BlogFallback = () => {
  return (
    <div className="border p-4 bg-card/50 rounded-lg border-border/50">
      <Skeleton className="w-3/5 h-5" />
      <Skeleton className="w-4/5 h-4 mt-2" />
      <div className="flex gap-1 flex-wrap mt-4">
        <Skeleton className="w-24 h-4" />
        <Skeleton className="w-20 h-4" />
        <Skeleton className="w-24 h-4" />
      </div>
    </div>
  );
};

export { Blogs, BlogFallback };
