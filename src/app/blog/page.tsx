import { Metadata } from "next";
import { ogDefaults, ogImageUrl } from "@/data/siteMetadata";
import BlogClient from "./BlogClient";

export const metadata: Metadata = {
  title: "Blog: AI, Engineering & Remote Teams",
  description:
    "Practical guides on AI automation, hiring dedicated engineers from India, and building remote teams. Written by engineers, not content teams.",
  keywords: [
    "hire developers india",
    "dedicated developer blog",
    "AI automation guides",
    "offshore engineering teams",
    "remote developer hiring",
    "india developer cost",
  ],
  openGraph: {
    ...ogDefaults("/blog/"),
    images: [ogImageUrl("Blog: AI, Engineering & Remote Teams")],
    title: "Blog: AI, Engineering & Remote Teams",
    description:
      "Practical guides on AI automation, hiring dedicated engineers from India, and building remote teams.",
  },
  alternates: {
    canonical: "https://wfnext.com/blog/",
  },
};

export default function BlogPage() {
  return <BlogClient />;
}
