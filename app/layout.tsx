import "./globals.css";
import { Metadata } from "next";
import Footer from "@/components/footer";
import { Header } from "@/components/header";
import { siteConfig } from "@/lib/site.config";
import { createMeta } from "@/lib/create-meta";
import { getGithubProfile } from "@/lib/github";
import { Space_Grotesk } from "next/font/google";
import { TooltipProvider } from "@/components/ui/tooltip";

const { name, summary } = siteConfig;
const fira = Space_Grotesk({ subsets: ["latin"], variable: "--font-sans" });

export const generateMetadata = async (): Promise<Metadata> => {
  const response = await getGithubProfile();
  const title = response.data?.viewer.name ?? name;

  return createMeta({
    title: {
      default: title || "",
      template: `%s | ${title}`,
    },
    description: summary,
    slug: "/",
  });
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fira.variable} scroll-smooth scroll-pt-14 dark`}
    >
      <TooltipProvider>
        <body className="antialiased text-sm">
          {/* header */}
          <Header />
          <div className="min-h-svh max-w-2xl w-full mx-auto flex flex-col font-sans">
            {/* main */}
            <main className="flex-1 pt-10 px-4 divide-y divide-dashed">
              {children}
            </main>

            {/* footer */}
            <Footer />
          </div>
        </body>
      </TooltipProvider>
    </html>
  );
}
