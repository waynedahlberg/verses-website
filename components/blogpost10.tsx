"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { cn } from "cn";

interface Blogpost10Props {
  title: string;
  description?: string;
  category?: string;
  date?: string;
  readTime?: string;
  body?: React.ReactNode;
  className?: string;
}

type Props = Partial<Blogpost10Props>;

const defaultProps: Blogpost10Props = {
  title: "Blog post",
};

const Blogpost10 = (props: Props) => {
  const { className, title, description, category, date, readTime, body } = {
    ...defaultProps,
    ...props,
  };

  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const next = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      setProgress(Math.min(100, Math.max(0, next)));
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const meta = [readTime, date].filter(Boolean).join(" · ");

  return (
    <section className={cn("relative pt-16 pb-20", className)}>
      <div className="fixed top-0 right-0 left-0 z-50 h-1 bg-muted" aria-hidden="true">
        <div
          className="h-full bg-primary transition-[width] duration-150 motion-reduce:transition-none"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="mx-auto w-full max-w-xl px-6">
        <p className="text-sm">
          <Link href="/" className="text-link underline underline-offset-2">
            Verses
          </Link>
          <span className="text-quiet"> · </span>
          <Link href="/blog" className="text-link underline underline-offset-2">
            Blog
          </Link>
        </p>

        {category ? (
          <p className="mt-10 text-xs font-medium tracking-widest text-quiet uppercase">
            {category}
          </p>
        ) : null}
        <h1
          className={cn(
            "text-3xl leading-tight font-semibold tracking-tight text-balance md:text-4xl",
            category ? "mt-4" : "mt-10",
          )}
        >
          {title}
        </h1>
        {description ? (
          <p className="mt-4 text-xl text-pretty text-quiet">{description}</p>
        ) : null}
        {meta ? <p className="mt-3 text-sm text-quiet">{meta}</p> : null}

        <article className="prose mt-10 font-sans">{body}</article>
      </div>
    </section>
  );
};

export { Blogpost10 };
