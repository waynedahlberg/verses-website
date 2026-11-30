import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import {
  formatPostDate,
  loadPosts,
  parsePost,
  publishedPosts,
  readingTime,
} from "./blog";

const directories: string[] = [];

afterEach(() => {
  for (const directory of directories.splice(0)) {
    rmSync(directory, { recursive: true, force: true });
  }
});

function postSource({
  title = "A sample note",
  description = "A short description.",
  date = "2026-11-29",
  draft = false,
  body = "Hello from the post.",
}: {
  title?: string;
  description?: string;
  date?: string;
  draft?: boolean;
  body?: string;
} = {}) {
  return `---
title: ${JSON.stringify(title)}
description: ${JSON.stringify(description)}
date: ${date}
cover:
  background: "#8a5a00"
  foreground: "#fff8ec"
${draft ? "draft: true\n" : ""}---

${body}
`;
}

describe("readingTime", () => {
  it("counts at least one minute", () => {
    expect(readingTime("Hello world")).toBe("1 min read");
    expect(readingTime("")).toBe("1 min read");
  });

  it("rounds from the word count and ignores code, markup, and imports", () => {
    const words = Array.from({ length: 400 }, () => "word").join(" ");
    expect(readingTime(words)).toBe("2 min read");
    expect(
      readingTime(`import { Figure } from "@/components/blog/figure"

${words}

\`\`\`
${Array.from({ length: 200 }, () => "hidden").join(" ")}
\`\`\`
`),
    ).toBe("2 min read");
  });
});

describe("formatPostDate", () => {
  it("formats a calendar date without shifting the day", () => {
    expect(formatPostDate("2026-11-29")).toBe("November 29, 2026");
  });
});

describe("parsePost", () => {
  it("reads the required frontmatter and keeps the YAML calendar date", () => {
    expect(parsePost("a-sample-note.mdx", postSource())).toMatchObject({
      slug: "a-sample-note",
      title: "A sample note",
      description: "A short description.",
      date: "2026-11-29",
      cover: { background: "#8a5a00", foreground: "#fff8ec" },
      draft: false,
      readTime: "1 min read",
    });
  });

  it("rejects a missing title, a bad date, and a file name that is not a slug", () => {
    expect(() => parsePost("note.mdx", postSource({ title: "  " }))).toThrow(
      /title/,
    );
    expect(() => parsePost("note.mdx", postSource({ date: "someday" }))).toThrow(
      /date/,
    );
    expect(() => parsePost("My Post.mdx", postSource())).toThrow(/kebab-case/);
  });
});

describe("loadPosts", () => {
  it("sorts newest first and can hide drafts", () => {
    const directory = mkdtempSync(join(tmpdir(), "verses-blog-"));
    directories.push(directory);
    writeFileSync(join(directory, "older.mdx"), postSource({ title: "Older", date: "2026-01-02" }));
    writeFileSync(join(directory, "newer.mdx"), postSource({ title: "Newer", date: "2026-06-01" }));
    writeFileSync(
      join(directory, "secret.mdx"),
      postSource({ title: "Secret", date: "2026-12-01", draft: true }),
    );
    writeFileSync(join(directory, "notes.txt"), "not a post");

    const posts = loadPosts(directory);

    expect(posts.map((post) => post.slug)).toEqual(["secret", "newer", "older"]);
    expect(publishedPosts(posts, false).map((post) => post.slug)).toEqual([
      "newer",
      "older",
    ]);
    expect(publishedPosts(posts, true)).toHaveLength(3);
  });

  it("loads the sample post shipped with the site", () => {
    const posts = loadPosts(join(process.cwd(), "content/blog"));
    const sample = posts.find((post) => post.slug === "a-sample-note");

    expect(sample).toMatchObject({
      title: "A sample note",
      date: "2026-11-29",
      draft: false,
      cover: { background: "#8a5a00", foreground: "#fff8ec" },
    });
    expect(sample?.description.length).toBeGreaterThan(0);
  });
});
