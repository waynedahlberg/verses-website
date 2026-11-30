import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "cn";

interface Blog122Post {
  title: string;
  description: string;
  date: string;
  readTime: string;
  href: string;
  cover: {
    background: string;
    foreground: string;
  };
}

interface Blog122Props {
  heading: string;
  description: string;
  posts: Blog122Post[];
  viewAllLabel?: string;
  viewAllHref?: string;
  className?: string;
}

type Props = Partial<Blog122Props>;

const defaultProps: Blog122Props = {
  heading: "Blog",
  description: "Notes from the Verses project.",
  posts: [],
};

const Blog122 = (props: Props) => {
  const { heading, description, posts, viewAllLabel, viewAllHref, className } = {
    ...defaultProps,
    ...props,
  };

  return (
    <section className={cn("pt-16 pb-20", className)}>
      <div className="mx-auto w-full max-w-6xl px-6">
        <p className="text-sm">
          <Link href="/" className="text-link underline underline-offset-2">
            Verses
          </Link>
        </p>

        <div className="mt-10 mb-12 flex flex-col gap-6 md:mb-16 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <h1 className="text-3xl font-semibold tracking-tight text-balance md:text-4xl">
              {heading}
            </h1>
            <p className="mt-4 text-xl text-pretty text-quiet">{description}</p>
          </div>
          {viewAllHref && viewAllLabel ? (
            <Link
              href={viewAllHref}
              className="group/all inline-flex shrink-0 items-center gap-1.5 text-sm font-medium underline-offset-4 hover:underline"
            >
              {viewAllLabel}
              <ArrowUpRight className="size-4 text-quiet transition-colors group-hover/all:text-foreground" />
            </Link>
          ) : null}
        </div>

        {posts.length === 0 ? (
          <p className="text-quiet">Nothing published yet.</p>
        ) : (
          <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 [&:has(>:hover)>:not(:hover)]:opacity-70">
            {posts.map((post) => (
              <article
                key={post.href}
                className="group/card flex flex-col transition-opacity duration-300 motion-reduce:transition-none"
              >
                <Link
                  href={post.href}
                  className="relative flex aspect-square flex-col justify-between overflow-hidden rounded-xl p-6 transition-transform duration-500 ease-out group-hover/card:-translate-y-1.5 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none motion-reduce:transition-none motion-reduce:group-hover/card:translate-y-0 sm:aspect-[4/5] md:p-8"
                  style={{
                    backgroundColor: post.cover.background,
                    color: post.cover.foreground,
                  }}
                >
                  <p className="text-xs font-medium tracking-wide uppercase tabular-nums opacity-70">
                    {post.date}
                  </p>
                  <span className="flex items-end justify-between gap-4">
                    <h2 className="text-3xl leading-[1.05] font-semibold tracking-tight text-balance md:text-4xl">
                      {post.title}
                    </h2>
                    <span
                      aria-hidden="true"
                      className="flex size-10 shrink-0 translate-y-2 items-center justify-center rounded-full border border-current opacity-0 transition-[opacity,translate] duration-300 group-hover/card:translate-y-0 group-hover/card:opacity-100 motion-reduce:translate-y-0"
                    >
                      <ArrowUpRight className="size-4" />
                    </span>
                  </span>
                </Link>
                <p className="mt-4 text-sm text-pretty text-quiet">{post.description}</p>
                <p className="mt-2 text-sm text-quiet">{post.readTime}</p>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export { Blog122 };
