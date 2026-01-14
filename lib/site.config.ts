export const siteConfig = {
  name: null,
  username: null,
  avatar: null,
  email: "your-email@domain.com",
  summary: `I believe in building in public and learning by shipping.
This site isn’t a static portfolio — it automatically evolves with my GitHub activity, reflecting the projects I’m working on, the technologies I’m using, and the progress I’m making over time.`,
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
