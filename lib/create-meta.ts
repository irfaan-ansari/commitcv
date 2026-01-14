import { Metadata } from "next";
import { absoluteUrl } from "./utils";

export const createMeta = ({
  title,
  description,
  type = "website",
  slug = "/",
  ...props
}: {
  title: string | { default: string; template: string };
  description: string;
  type?: "website" | "article";
  slug?: string;
  [key: string]: Metadata[keyof Metadata];
}): Metadata => {
  let ogTitle = title;
  if (title && typeof title === "object") ogTitle = title.default;

  const ogUrl = new URL(absoluteUrl("/og"));
  ogUrl.searchParams.set("title", ogTitle as string);
  ogUrl.searchParams.set("description", description);

  return {
    title,
    description,
    openGraph: {
      title: ogTitle,
      description,
      type,
      url: absoluteUrl(slug),
      images: [
        {
          url: ogUrl,
          width: 1200,
          height: 630,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description,
      images: [ogUrl],
    },
    metadataBase: absoluteUrl(),
    ...props,
  };
};
