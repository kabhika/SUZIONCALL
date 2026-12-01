import { readFileSync, readdirSync } from "fs";
import { join } from "path";
import { marked } from "marked";

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  /** ISO date (yyyy-mm-dd). May be backdated deliberately — see build log. */
  date: string;
  /** ISO date when the post was last substantially revised. */
  updated?: string;
  category: string;
  tags: string[];
  /** Rendered markdown body (trusted in-repo content, not visitor input). */
  html: string;
  readingMinutes: number;
};

type Frontmatter = {
  title: string;
  description: string;
  date: string;
  updated?: string;
  category: string;
  tags: string[];
};

/**
 * Minimal `key: value` frontmatter parser (no YAML). Values are plain strings;
 * `tags` is a comma-separated list. Keeps the content pipeline dependency-free
 * apart from marked.
 */
function stripQuotes(value: string): string {
  // The content files wrap values in double quotes (YAML habit). Strip one
  // matching pair so titles, descriptions and categories render bare — without
  // this every post's <title>, snippet and headline carried literal quotes.
  if (value.length >= 2 && value.startsWith('"') && value.endsWith('"')) {
    return value.slice(1, -1);
  }
  return value;
}

function parseFrontmatter(raw: string): { data: Frontmatter; body: string } {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(raw);
  if (!match) throw new Error("Blog post missing --- frontmatter block");

  const lines = match[1].split(/\r?\n/);
  const map = new Map<string, string>();
  for (const line of lines) {
    if (!line.trim() || line.trim().startsWith("#")) continue;
    const idx = line.indexOf(":");
    if (idx === -1) continue;
    map.set(line.slice(0, idx).trim(), stripQuotes(line.slice(idx + 1).trim()));
  }

  const title = map.get("title");
  const description = map.get("description");
  const date = map.get("date");
  const category = map.get("category");
  if (!title || !description || !date || !category) {
    throw new Error("Blog post frontmatter requires title, description, date and category");
  }

  return {
    data: {
      title,
      description,
      date,
      updated: map.get("updated") || undefined,
      category,
      tags: (map.get("tags") || "")
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
    },
    body: match[2],
  };
}

function readingMinutes(html: string): number {
  const words = html.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

let cache: BlogPost[] | null = null;

export function getBlogPosts(): BlogPost[] {
  if (cache) return cache;

  const dir = join(process.cwd(), "content", "blog");
  const posts = readdirSync(dir)
    .filter((f) => f.endsWith(".md"))
    .map((file) => {
      const raw = readFileSync(join(dir, file), "utf8");
      const { data, body } = parseFrontmatter(raw);
      const html = marked.parse(body, { async: false }) as string;
      return {
        slug: file.replace(/\.md$/, ""),
        ...data,
        html,
        readingMinutes: readingMinutes(html),
      } satisfies BlogPost;
    })
    // Newest first; an `updated` stamp does not reorder the list.
    .sort((a, b) => (a.date < b.date ? 1 : -1));

  cache = posts;
  return posts;
}

export function getBlogPost(slug: string): BlogPost | undefined {
  return getBlogPosts().find((p) => p.slug === slug);
}
