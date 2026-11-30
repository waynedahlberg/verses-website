import type { Metadata } from "next";
import type { ComponentType } from "react";
import { notFound } from "next/navigation";
import { Blogpost10 } from "@/components/blogpost10";
import { formatPostDate, publishedPosts, type Post } from "@/lib/blog";
import { getPosts } from "@/lib/get-posts";

type BlogPostPageProps = {
  params: Promise<{ slug: string }>;
};

export const instant = false;

async function findPost(slug: string): Promise<Post | undefined> {
  const posts = publishedPosts(await getPosts(), process.env.NODE_ENV === "development");
  return posts.find((post) => post.slug === slug);
}

export async function generateStaticParams() {
  const posts = publishedPosts(await getPosts(), process.env.NODE_ENV === "development");
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await findPost(slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.description,
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = await findPost(slug);
  if (!post) notFound();

  const { default: Content } = (await import(`@/content/blog/${slug}.mdx`)) as {
    default: ComponentType;
  };

  return (
    <main>
      <Blogpost10
        title={post.title}
        description={post.description}
        date={formatPostDate(post.date)}
        readTime={post.readTime}
        body={<Content />}
      />
    </main>
  );
}
