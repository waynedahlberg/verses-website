import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import matter from "gray-matter";

const WORDS_PER_MINUTE = 200;
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const ISO_DATE = /^(\d{4})-(\d{2})-(\d{2})$/;

export type PostCover = {
  background: string;
  foreground: string;
};

export type Post = {
  slug: string;
  title: string;
  description: string;
  date: string;
  cover: PostCover;
  draft: boolean;
  readTime: string;
};

export function readingTime(markdown: string): string {
  const text = markdown
    .replace(/^\s*import\s.+$/gm, " ")
    .replace(/^\s*export\s.+$/gm, " ")
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/!\[[^\]]*]\([^)]*\)/g, " ")
    .replace(/\[([^\]]*)]\([^)]*\)/g, "$1")
    .replace(/<\/?[^>]+>/g, " ")
    .replace(/[#>*_`~]/g, " ");
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.round(words / WORDS_PER_MINUTE));
  return `${minutes} min read`;
}

export function formatPostDate(isoDate: string): string {
  const match = ISO_DATE.exec(isoDate);
  if (!match) {
    throw new Error(`Invalid date: ${isoDate}`);
  }

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);

  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(year, month - 1, day)));
}

export function parsePost(filename: string, source: string): Post {
  if (!filename.endsWith(".mdx")) {
    throw new Error(`${filename}: posts must use the .mdx extension`);
  }

  const slug = filename.slice(0, -".mdx".length);
  if (!SLUG.test(slug)) {
    throw new Error(`${filename}: use a lowercase kebab-case file name`);
  }

  const { data, content } = matter(source);

  return {
    slug,
    title: requireString(data.title, "title", filename),
    description: requireString(data.description, "description", filename),
    date: requireDate(data.date, filename),
    cover: requireCover(data.cover, filename),
    draft: data.draft === true,
    readTime: readingTime(content),
  };
}

export function loadPosts(directory: string): Post[] {
  if (!existsSync(directory)) return [];

  return readdirSync(directory)
    .filter((name) => name.endsWith(".mdx"))
    .map((name) => parsePost(name, readFileSync(join(directory, name), "utf8")))
    .sort(
      (a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug),
    );
}

export function publishedPosts(posts: Post[], includeDrafts: boolean): Post[] {
  return includeDrafts ? posts : posts.filter((post) => !post.draft);
}

function requireString(value: unknown, field: string, filename: string): string {
  if (typeof value !== "string" || value.trim() === "") {
    throw new Error(`${filename}: frontmatter "${field}" must be a non-empty string`);
  }
  return value.trim();
}

function requireDate(value: unknown, filename: string): string {
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    // YAML dates arrive as UTC midnight. Local getters would shift the day
    // behind UTC, so the calendar date is read in UTC.
    const year = value.getUTCFullYear();
    const month = String(value.getUTCMonth() + 1).padStart(2, "0");
    const day = String(value.getUTCDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }

  if (typeof value === "string" && ISO_DATE.test(value)) {
    const [, year, month, day] = ISO_DATE.exec(value) ?? [];
    const utc = new Date(Date.UTC(Number(year), Number(month) - 1, Number(day)));
    if (
      utc.getUTCFullYear() !== Number(year) ||
      utc.getUTCMonth() !== Number(month) - 1 ||
      utc.getUTCDate() !== Number(day)
    ) {
      throw new Error(`${filename}: frontmatter "date" is not a real calendar date`);
    }
    return value;
  }

  throw new Error(`${filename}: frontmatter "date" must be YYYY-MM-DD`);
}

function requireCover(value: unknown, filename: string): PostCover {
  if (typeof value !== "object" || value === null) {
    throw new Error(
      `${filename}: frontmatter "cover" must include background and foreground`,
    );
  }

  const cover = value as Record<string, unknown>;
  return {
    background: requireString(cover.background, "cover.background", filename),
    foreground: requireString(cover.foreground, "cover.foreground", filename),
  };
}
