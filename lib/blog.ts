import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { BlogPost } from "./types";

const BLOG_DIR = path.join(process.cwd(), "content/blog");

export function getPosts(limit?: number) {
  const posts = fs.readdirSync(BLOG_DIR).map((file) => {
    const slug = file.replace(/\.mdx$/, "");
    const { data } = getPost(slug);

    return {
      data,
    } as BlogPost;
  });

  posts.sort(
    (a, b) => new Date(b.data.date).getTime() - new Date(a.data.date).getTime()
  );

  return limit ? posts.slice(0, limit) : posts;
}

export function getPost(slug: string) {
  const raw = fs.readFileSync(path.join(BLOG_DIR, `${slug}.mdx`), "utf-8");

  const { data, content } = matter(raw);
  const time = calculateReadingTime(content);
  const readTime = `${time} min read`;
  return { data: { ...data, slug, readTime }, content } as BlogPost;
}

export const calculateReadingTime = (content: string): number => {
  const words = content?.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
};
