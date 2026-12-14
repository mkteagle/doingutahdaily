import { postService, socialService } from "@dud/db";
import { Home } from "@/components/screens/Home";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-dynamic";
export const metadata = { alternates: { canonical: "/" } };

const siteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Doing Utah Daily",
  url: new URL("/", SITE_URL).href,
};

export default async function Page() {
  const [posts, social] = await Promise.allSettled([
    postService.getPublishedPostSummaries(3),
    socialService.getSocialPosts({ platform: "instagram", limit: 4 }),
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(siteSchema) }} />
      <Home
        posts={posts.status === "fulfilled" ? posts.value.map((post) => ({
          slug: post.slug,
          title: post.title,
          excerpt: post.excerpt ?? "",
        })) : []}
        instagram={social.status === "fulfilled" ? social.value : []}
      />
    </>
  );
}
