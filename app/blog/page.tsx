import type { Metadata } from "next";
import { Blog122 } from "@/components/blog122";
import { formatPostDate, publishedPosts } from "@/lib/blog";
import { getPosts } from "@/lib/get-posts";

export const metadata: Metadata = {
  title: "Blog",
  description: "Notes from the Verses project.",
};

export default async function BlogPage() {
  const posts = publishedPosts(await getPosts(), process.env.NODE_ENV === "development");

  return (
    <main>
      <Blog122
        heading="Blog"
        description="Notes from the Verses project."
        posts={posts.map((post) => ({
          title: post.title,
          description: post.description,
          date: formatPostDate(post.date),
          readTime: post.readTime,
          href: `/blog/${post.slug}`,
          cover: post.cover,
        }))}
      />
    </main>
  );
}
