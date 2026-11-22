import type { Metadata } from "next";
import Link from "next/link";
import { SeoPageShell } from "@/components/SeoPageShell";
import { getBlogPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Trailer Safety Tips & Guides",
  description:
    "Practical safety checks, tips and buying advice for trailer, truck and caravan owners in Sydney — pre-trip electrical checks, suzi coil care and holiday checklists from the SuziOnCall team.",
  alternates: { canonical: "/blog" },
};

function formatDate(iso: string): string {
  return new Date(`${iso}T00:00:00+11:00`).toLocaleDateString("en-AU", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function BlogIndexPage() {
  const posts = getBlogPosts();

  return (
    <SeoPageShell
      eyebrow="Blog"
      h1="Trailer Safety Tips & Guides"
      intro="Safety checks, maintenance tips and plain-English buying advice for anyone who tows — written by the team that delivers trailer electrical parts to drivers across Sydney."
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Blog", href: "/blog" }]}
    >
      <ul className="space-y-6">
        {posts.map((post) => (
          <li
            key={post.slug}
            className="rounded-xl border border-border-subtle bg-surface-raised p-6 transition-colors hover:border-accent/50"
          >
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-foreground-muted">
              <span className="font-semibold uppercase tracking-wide text-accent">
                {post.category}
              </span>
              <span aria-hidden>·</span>
              <time dateTime={post.date}>{formatDate(post.date)}</time>
              <span aria-hidden>·</span>
              <span>{post.readingMinutes} min read</span>
            </div>
            <h2 className="mt-2 text-xl font-bold text-foreground">
              <Link href={`/blog/${post.slug}`} className="hover:text-accent">
                {post.title}
              </Link>
            </h2>
            <p className="mt-2 text-sm text-foreground-muted">{post.description}</p>
            <Link
              href={`/blog/${post.slug}`}
              className="mt-3 inline-block text-sm font-semibold text-accent hover:underline"
            >
              Read the article →
            </Link>
          </li>
        ))}
      </ul>
    </SeoPageShell>
  );
}
