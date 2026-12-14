import type { MetadataRoute } from "next";
import { postService } from "@dud/db";
import { blogArchiveUrl, STORIES_PER_PAGE } from "@/lib/blogArchive";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await postService.getPublishedPostSummaries();
  const pages = ["/", "/activities", "/events", "/blog", "/instagram", "/about", "/contact", "/newsletter", "/submit", "/privacy", "/terms"];
  const archivePages = Math.ceil(posts.length / STORIES_PER_PAGE);
  for (let page = 2; page <= archivePages; page++) {
    pages.push(blogArchiveUrl({ page }));
  }

  return [
    ...pages.map((path) => ({ url: new URL(path, SITE_URL).href })),
    ...posts.map((post) => ({
      url: `${SITE_URL}/blog/${encodeURIComponent(post.slug)}`,
      lastModified: post.updatedAt,
    })),
  ];
}
