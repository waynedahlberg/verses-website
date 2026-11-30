"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "cn";

import { Button } from "@/components/ui/button";

interface Hero569Props {
  headingLines: string[];
  description: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryHref: string;
  image: { src: string; alt: string };
  caption: string;
  badgeYears: string;
  badgeRing: string;
  className?: string;
}

type Props = Partial<Hero569Props>;

const defaultProps: Hero569Props = {
  headingLines: ["Ten years of", "drawing rooms", "people want", "to stay in."],
  description:
    "Moss & Webb started with two desks above a bike shop in Leeds. A decade on, we have finished 140 homes, schools and studios, and we still answer the phone ourselves.",
  primaryLabel: "See the ten-year book",
  primaryHref: "#",
  secondaryLabel: "Start a project",
  secondaryHref: "#",
  image: {
    src: "https://cdn.shadcnblocks.com/shadcnblocks/image-set/modern/about-company/photo-6-3x4.jpg",
    alt: "A person walking along a curved copper stairwell beside tall windows",
  },
  caption: "Calder Street stair, completed 2019",
  badgeYears: "10",
  badgeRing: "Moss & Webb Architects · 2016 to 2026 · ",
};

const Hero569 = (props: Props) => {
  const {
    headingLines,
    description,
    primaryLabel,
    primaryHref,
    secondaryLabel,
    secondaryHref,
    image,
    caption,
    badgeYears,
    badgeRing,
    className,
  } = { ...defaultProps, ...props };
  const reduce = useReducedMotion();

  return (
    <section
      className={cn(
        "overflow-hidden bg-[#DB9000] py-16 text-zinc-950 md:py-24",
        className,
      )}
    >
      <div className="container mx-auto px-6">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="flex flex-col gap-10 lg:col-span-8">
            <h2 className="font-sans text-6xl leading-[0.92] font-semibold tracking-tight sm:text-7xl md:text-8xl xl:text-[7rem]">
              {headingLines.map((line, i) => (
                <span key={line} className="block overflow-hidden pb-[0.06em]">
                  <motion.span
                    className="block"
                    initial={reduce ? false : { y: "105%" }}
                    animate={{ y: "0%" }}
                    transition={{
                      duration: 0.9,
                      delay: 0.1 + i * 0.09,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h2>
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="flex flex-col gap-6"
            >
              <p className="max-w-md text-lg leading-relaxed text-zinc-800">
                {description}
              </p>
              <div className="flex flex-wrap gap-3">
                <Button
                  size="lg"
                  className="bg-zinc-950 text-lime-50 hover:bg-zinc-800"
                  render={<Link href={primaryHref} />}
                  nativeButton={false}
                >
                  {primaryLabel}
                  <ArrowUpRight />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-zinc-950 bg-transparent text-zinc-950 hover:bg-zinc-950/5 hover:text-zinc-950 dark:border-zinc-950 dark:bg-transparent dark:hover:bg-zinc-950/5"
                  render={<Link href={secondaryHref} />}
                  nativeButton={false}
                >
                  {secondaryLabel}
                </Button>
              </div>
            </motion.div>
          </div>
          <motion.figure
            initial={reduce ? false : { opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-xs sm:max-w-sm lg:col-span-4 lg:max-w-none"
          >
            <div className="overflow-hidden rounded-2xl">
              <img
                src={image.src}
                alt={image.alt}
                className="aspect-[3/4] w-full object-cover"
              />
            </div>
            <figcaption className="mt-3 text-sm text-zinc-800">
              {caption}
            </figcaption>
            <div className="absolute -top-10 -left-4 size-32 sm:-left-10 md:-left-14 md:size-40">
              <motion.svg
                viewBox="0 0 200 200"
                className="absolute inset-0 size-full"
                animate={reduce ? undefined : { rotate: 360 }}
                transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
                aria-hidden="true"
              >
                <circle cx="100" cy="100" r="100" className="fill-white" />
                <defs>
                  <path
                    id="hero569-ring"
                    d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0"
                  />
                </defs>
                <text className="fill-zinc-950 text-[13px] font-medium tracking-[0.12em] uppercase">
                  <textPath href="#hero569-ring">
                    {badgeRing.repeat(2)}
                  </textPath>
                </text>
              </motion.svg>
              <span className="absolute inset-0 flex items-center justify-center font-sans text-5xl font-semibold text-zinc-950 md:text-6xl">
                {badgeYears}
              </span>
            </div>
          </motion.figure>
        </div>
      </div>
    </section>
  );
};

export { Hero569 };
