# CommitCV 🚀

### A GitHub-Powered Portfolio & MDX Blog

> Your portfolio should reflect what you’re _actually_ building.  
> **CommitCV updates itself using GitHub — and lets you write blog with MDX.**

![CommitCV Banner](https://banner-url)

---

## ✨ What is CommitCV?

**CommitCV** is a developer portfolio that automatically syncs with your **GitHub activity** and includes a **built-in MDX blog**.

- No CMS.
- No manual updates.
- Your GitHub + your writing = your personal site.

---

## 🔥 Key Features

✅ Auto-syncs GitHub data  
✅ Live repositories & activity  
✅ Contribution visualizations  
✅ Built-in **MDX blog**  
✅ Config-based customization  
✅ Fully responsive  
✅ SEO-friendly  
✅ Deploy in minutes

---

## 🧠 Why CommitCV?

- Reflects real GitHub activity ✅
- Lets you write blogs in MDX ✅
- Is easy to customize via config ✅

Perfect for:

- Developers
- Freelancers
- Indie hackers
- Open-source contributors
- Students

---

## 🛠 Customization via `site.config.ts`

CommitCV is **config-first**.

Update `/lib/site.config.ts`:

```ts
export const siteConfig = {
  name: null,
  username: null,
  avatar: null,
  email: "your-email@domain.com",
  summary: `I build things in public.
This site updates itself based on what I’m actually working on.`,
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
```

---

## ✍️ Built-in MDX Blog

Write blog posts using MDX:

- Markdown + React components
- Code blocks
- Custom components
- Perfect for dev blogging
  Just drop files into the content/blog directory and publish.

---

## 🚀 Getting Started

```bash
git clone https://github.com/irfaan-ansari/commitcv.git
cd commitcv
npm install
npm run dev
```

Create .env:

```
GITHUB_BASE_URL=https://api.github.com/graphql/
GITHUB_TOKEN=your_github_token
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

Your portfolio is live 🔥

**Demo:** [https://commitcv.vercel.app](https://commitcv.vercel.app)
