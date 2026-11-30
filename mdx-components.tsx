import type { MDXComponents } from "mdx/types";
import Link from "next/link";
import type { ComponentProps } from "react";
import { Note } from "@/components/blog/note";
import { RemoteImage } from "@/components/blog/remote-image";

function MdxLink({ href, children, ...props }: ComponentProps<"a">) {
  if (!href) {
    return <a {...props}>{children}</a>;
  }

  if (href.startsWith("/")) {
    return (
      <Link href={href} {...props}>
        {children}
      </Link>
    );
  }

  const external = href.startsWith("http://") || href.startsWith("https://");

  return (
    <a
      href={href}
      {...props}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
    >
      {children}
    </a>
  );
}

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    ...components,
    a: MdxLink,
    img: RemoteImage,
    Note,
  };
}
