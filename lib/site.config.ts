export const siteConfig = {
  name: null,
  username: null,
  avatar: null,
  email: "your-email@domain.com",
  summary: `I build things in public.
This site updates itself based on what I’m actually working on.
This site updates itself based on what I’m actually working on.
This site updates itself based.`,
};

export const navLinks = [
  { label: "Languages", slug: "/#languages" },
  { label: "Activity", slug: "/#activity" },
  { label: "Projects", slug: "/projects" },
  { label: "Blog", slug: "/blog" },
];

export const GITHUB_BASE_URL = process.env.GITHUB_BASE_URL;
export const GITHUB_TOKEN = process.env.GITHUB_TOKEN;
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL;
