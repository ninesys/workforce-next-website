import { MetadataRoute } from "next";
import { blogPosts } from "@/data/blogPosts";
import { jobOpenings } from "@/data/jobOpenings";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://wfnext.com";
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    // Hire developers (consolidated 2026-11-30)
    { url: `${baseUrl}/hire/developers/`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    // Consulting pages
    { url: `${baseUrl}/consulting/it-consulting/`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/consulting/scalability-consulting/`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/consulting/mvp-consulting/`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    // Segment pages
    { url: `${baseUrl}/for/founders/`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/for/startups/`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/for/enterprise/`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/for/gcc-india/`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/for/europe/`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/for/usa-canada/`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/for/australia/`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/for/dubai/`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    // Industry pages
    { url: `${baseUrl}/industries/healthcare/`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/industries/logistics/`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    // Standalone landing pages
    { url: `${baseUrl}/ai-automation-agency/`, lastModified: now, changeFrequency: "monthly", priority: 1.0 },
    { url: `${baseUrl}/qa-testing-services/`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/nearshore-software-development/`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/aeo-seo-for-saas/`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/ai-developers-who-build-ai/`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/hire-data-analysts-engineers/`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/hire/developers/`, lastModified: now, changeFrequency: "monthly", priority: 1.0 },
    // Industry pages
    { url: `${baseUrl}/industries/healthcare/`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/industries/logistics/`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    // Core pages
    { url: `${baseUrl}/how-we-work/`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/why-teams-stay/`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/india-handled/`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    // Blog listing
    { url: `${baseUrl}/blog/`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    // Utility pages
    { url: `${baseUrl}/faq/`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${baseUrl}/contact/`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/careers/`, lastModified: now, changeFrequency: "weekly", priority: 0.6 },
    { url: `${baseUrl}/privacy-policy/`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${baseUrl}/terms-of-use/`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
  ];

  // Blog posts
  const blogRoutes: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}/`,
    lastModified: new Date(post.publishedAt),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  // Career job openings
  const jobRoutes: MetadataRoute.Sitemap = jobOpenings.map((job) => ({
    url: `${baseUrl}/careers/${job.slug}/`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));

  return [...staticRoutes, ...blogRoutes, ...jobRoutes];
}
