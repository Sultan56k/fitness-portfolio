import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getAllPosts } from "@/lib/blog";
import { siteConfig } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PostCard } from "@/components/blog/PostCard";

/**
 * The newest articles, on the homepage.
 *
 * This is internal linking, not decoration. The homepage is the page every
 * external link and every branded search lands on, so it holds most of the
 * site's ranking authority — and before this section it passed none of it to
 * the blog except through one nav item. Linking the newest posts from here
 * gets them crawled within days of publishing rather than whenever the crawler
 * next walks /blog, and tells search engines the articles matter to the site.
 *
 * Server component: the list is read from disk at build time, and the daily
 * publish rebuild refreshes it with no extra wiring.
 */
export function LatestPosts({ limit = 3 }: { limit?: number }) {
  const posts = getAllPosts().slice(0, limit);

  if (posts.length === 0) return null;

  return (
    <section
      id="journal"
      className="relative border-b border-white/8 py-24 md:py-32"
      aria-labelledby="journal-heading"
    >
      <div className="section-container">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            id="journal-heading"
            label={siteConfig.blog.label}
            title="Fitness & Nutrition Guides"
            subtitle="Practical articles on diet plans, fat loss, and strength training — written for real schedules and Pakistani kitchens."
          />
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm font-semibold text-accent-lime transition-colors hover:text-white"
          >
            Read all articles
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </div>
    </section>
  );
}
