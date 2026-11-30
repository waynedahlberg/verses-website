import Link from "next/link";
import Image from "next/image";
import { cn } from "cn";

import { Button } from "@/components/ui/button";

type FooterLink = { text: string; url: string; external?: boolean };

interface Footer25Props {
  heading?: string;
  personalMessage?: string;
  ctaText?: string;
  ctaHref?: string;
  email?: string;
  menuItems?: { title: string; links: FooterLink[] }[];
  copyright?: string;
  bottomLinks?: FooterLink[];
  className?: string;
}

const defaultProps: Required<
  Omit<Footer25Props, "className">
> = {
  heading: "Verses",
  personalMessage:
    "A scripture reader. Favorites, progress, and bookmarks stay on your device.",
  ctaText: "Join TestFlight",
  ctaHref: "https://testflight.apple.com/join/tMuhWBDZ",
  email: "hello@readverses.app",
  menuItems: [
    {
      title: "Site",
      links: [
        { text: "Standard Works", url: "/#text" },
        { text: "Audio", url: "/#audio" },
        { text: "TestFlight", url: "/#testflight" },
        { text: "Blog", url: "/blog" },
      ],
    },
    {
      title: "Social",
      links: [
        {
          text: "X (Twitter)",
          url: "https://x.com/readverses",
          external: true,
        },
      ],
    },
  ],
  copyright: "© 2026 Verses. All rights reserved.",
  bottomLinks: [
    { text: "Privacy Policy", url: "/privacy" },
    { text: "Contact", url: "/contact" },
  ],
};

const FooterLinkItem = ({
  link,
  className,
}: {
  link: FooterLink;
  className: string;
}) => {
  if (link.external) {
    return (
      <a
        href={link.url}
        className={className}
        target="_blank"
        rel="noreferrer"
      >
        {link.text}
      </a>
    );
  }

  return (
    <Link href={link.url} className={className}>
      {link.text}
    </Link>
  );
};

const Footer25 = (props: Footer25Props) => {
  const {
    heading,
    personalMessage,
    ctaText,
    ctaHref,
    email,
    menuItems,
    copyright,
    bottomLinks,
    className,
  } = { ...defaultProps, ...props };

  return (
    <section className={cn("bg-background py-16 md:py-24", className)}>
      <div className="container mx-auto px-6">
        <div className="mx-auto max-w-7xl rounded-lg bg-background p-8 md:p-12">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-12">
            <div className="lg:col-span-1">
              <Link href="/" aria-label="Verses" className="mb-4 inline-flex items-center">
                <Image
                  src="/images/verses-logo.png"
                  alt={heading}
                  width={420}
                  height={128}
                  className="h-8 w-[105px] object-contain object-left"
                  style={{ width: "auto", height: "2rem" }}
                />
              </Link>
              <p className="mb-6 text-sm leading-relaxed text-quiet">
                {personalMessage}
              </p>
              <Button
                render={
                  <Link
                    href={ctaHref}
                    target="_blank"
                    rel="noreferrer"
                  />
                }
                nativeButton={false}
              >
                {ctaText}
              </Button>
            </div>
            {menuItems.map((menu) => (
              <div key={menu.title}>
                <h3 className="mb-4 text-sm font-medium tracking-wider text-primary uppercase">
                  {menu.title}
                </h3>
                <ul className="space-y-3">
                  {menu.links.map((link) => (
                    <li key={link.text}>
                      <FooterLinkItem
                        link={link}
                        className="border-b border-transparent text-quiet transition-all duration-300 ease-in-out hover:border-link hover:text-link"
                      />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div>
              <h3 className="mb-4 text-sm font-medium tracking-wider text-primary uppercase">
                Contact
              </h3>
              <ul className="space-y-3">
                <li>
                  <a
                    href={`mailto:${email}`}
                    className="border-b border-transparent text-quiet transition-all duration-300 ease-in-out hover:border-link hover:text-link"
                  >
                    {email}
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-rule pt-8 md:flex-row">
            <p className="text-sm text-quiet">{copyright}</p>
            <div className="flex gap-4">
              {bottomLinks.map((link) => (
                <FooterLinkItem
                  key={link.text}
                  link={link}
                  className="text-sm text-quiet transition-colors hover:text-link"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export { Footer25 };
