import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { EmergencyCTAGroup } from "@/components/EmergencyCTAGroup";
import { JsonLd } from "@/components/JsonLd";
import { siteConfig } from "@/site.config";
import { getBlogPost, getBlogPosts } from "@/lib/blog";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getBlogPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      publishedTime: `${post.date}T00:00:00+11:00`,
      modifiedTime: post.updated ? `${post.updated}T00:00:00+11:00` : undefined,
      title: post.title,
      description: post.description,
    },
  };
}

function formatDate(iso: string): string {
  return new Date(`${iso}T00:00:00+11:00`).toLocaleDateString("en-AU", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  const related = getBlogPosts().filter((p) => p.slug !== post.slug).slice(0, 2);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: `${post.date}T00:00:00+11:00`,
    dateModified: post.updated
      ? `${post.updated}T00:00:00+11:00`
      : `${post.date}T00:00:00+11:00`,
    mainEntityOfPage: `${siteConfig.brand.url}/blog/${post.slug}`,
    inLanguage: "en-AU",
    author: {
      "@type": "Organization",
      name: siteConfig.brand.name,
      url: siteConfig.brand.url,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.brand.name,
      url: siteConfig.brand.url,
      logo: {
        "@type": "ImageObject",
        url: `${siteConfig.brand.url}${siteConfig.brand.assets.icon512}`,
      },
    },
  };

  return (
    <div>
      <JsonLd data={articleJsonLd} />
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Blog", href: "/blog" },
          { label: post.title, href: `/blog/${post.slug}` },
        ]}
      />

      <header className="mx-auto max-w-3xl px-4 pt-8 pb-4 sm:px-6">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-foreground-muted">
          <span className="font-semibold uppercase tracking-wide text-accent">
            {post.category}
          </span>
          <span aria-hidden>·</span>
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span aria-hidden>·</span>
          <span>{post.readingMinutes} min read</span>
        </div>
        <h1 className="mt-2 text-3xl font-bold text-foreground sm:text-4xl">
          {post.title}
        </h1>
        <p className="mt-4 text-lg text-foreground-muted">{post.description}</p>
      </header>

      <article
        className="mx-auto max-w-3xl px-4 py-8 text-sm leading-relaxed text-foreground-muted sm:px-6
          [&_a]:text-accent [&_a]:underline
          [&_blockquote]:border-l-4 [&_blockquote]:border-accent/60 [&_blockquote]:pl-4 [&_blockquote]:italic
          [&_h2]:mt-10 [&_h2]:scroll-mt-24 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-foreground
          [&_h3]:mt-8 [&_h3]:scroll-mt-24 [&_h3]:text-base [&_h3]:font-bold [&_h3]:text-foreground
          [&_li]:mb-2 [&_li]:pl-1
          [&_ol]:list-decimal [&_ol]:mt-4 [&_ol]:space-y-1 [&_ol]:pl-6
          [&_p]:mt-4
          [&_strong]:font-semibold [&_strong]:text-foreground
          [&_ul]:list-disc [&_ul]:mt-4 [&_ul]:space-y-1 [&_ul]:pl-6"
        dangerouslySetInnerHTML={{ __html: post.html }}
      />

      {post.tags.length > 0 && (
        <div className="mx-auto max-w-3xl px-4 pb-4 sm:px-6">
          <div className="flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-border-subtle px-3 py-1 text-xs text-foreground-muted"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
        <div className="rounded-xl border border-accent/40 bg-surface-raised p-6">
          <h2 className="text-lg font-bold text-foreground">
            Broken down with a dead cable right now?
          </h2>
          <p className="mt-2 text-sm text-foreground-muted">
            We deliver replacement suzi coils, plugs and trailer electrical parts to drivers
            across Sydney. Describe your trailer and plug — we will identify the right part on
            the phone.
          </p>
          <EmergencyCTAGroup className="mt-4" />
        </div>
      </div>

      {related.length > 0 && (
        <section className="mx-auto max-w-3xl px-4 pb-12 sm:px-6">
          <h2 className="text-lg font-bold text-foreground">More from the blog</h2>
          <ul className="mt-4 space-y-4">
            {related.map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/blog/${p.slug}`}
                  className="block rounded-xl border border-border-subtle bg-surface-raised p-5 transition-colors hover:border-accent/50"
                >
                  <span className="text-xs font-semibold uppercase tracking-wide text-accent">
                    {p.category}
                  </span>
                  <span className="mt-1 block text-base font-bold text-foreground">
                    {p.title}
                  </span>
                  <span className="mt-1 block text-sm text-foreground-muted">
                    {p.description}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
