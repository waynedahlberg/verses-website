"use client";

import type { ReactNode } from "react";
import { Search, ShoppingBag } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { cn } from "cn";

import { Button } from "@/components/ui/button";

interface AppProduct {
  name: string;
  price: string;
  colour: string;
  image: { src: string; alt: string };
}

interface Hero707Props {
  heading: ReactNode;
  description: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  storeName: string;
  products: AppProduct[];
  className?: string;
}

type Props = Partial<Hero707Props>;

const defaultProps: Hero707Props = {
  heading: "The whole shop in your pocket",
  description:
    "New pairs land in the app every Thursday at 8am, a day before the store. Save your size once and check out with a single tap.",
  primaryLabel: "Get the app",
  primaryHref: "#",
  storeName: "Pell Street",
  products: [
    {
      name: "Harbour Runner",
      price: "$148",
      colour: "Sky mesh",
      image: {
        src: "https://cdn.shadcnblocks.com/shadcnblocks/block/ecommerce/clothes/Stylish-Sneaker-on-Teal-Background-2.png",
        alt: "A blue and white mesh running shoe on a teal background",
      },
    },
    {
      name: "Moss Trail",
      price: "$162",
      colour: "Sand suede",
      image: {
        src: "https://cdn.shadcnblocks.com/shadcnblocks/block/ecommerce/clothes/Stylish-Sneaker-on-Green-Background-2.png",
        alt: "A tan suede trail shoe with a black sole on a green background",
      },
    },
    {
      name: "Day Court",
      price: "$136",
      colour: "Chalk and grey",
      image: {
        src: "https://cdn.shadcnblocks.com/shadcnblocks/block/ecommerce/clothes/Stylish-Sneakers-on-Solid-Background-2.png",
        alt: "A pair of white and grey chunky trainers on a blue-green background",
      },
    },
  ],
};

const ease = [0.22, 1, 0.36, 1] as const;

const Hero707 = (props: Props) => {
  const {
    heading,
    description,
    primaryLabel,
    primaryHref,
    secondaryLabel,
    secondaryHref,
    storeName,
    products,
    className,
  } = { ...defaultProps, ...props };
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const product = products[index];

  useEffect(() => {
    if (reduce || products.length < 2) return;
    const id = window.setInterval(
      () => setIndex((i) => (i + 1) % products.length),
      3200,
    );
    return () => window.clearInterval(id);
  }, [reduce, products.length]);

  const buttons = (
    <div className="flex flex-wrap justify-center gap-3 lg:justify-end">
      <Button size="lg" render={<a href={primaryHref} />} nativeButton={false}>
        {primaryLabel}
      </Button>
      {secondaryLabel && secondaryHref ? (
        <Button
          size="lg"
          variant="outline"
          render={<a href={secondaryHref} />}
          nativeButton={false}
        >
          {secondaryLabel}
        </Button>
      ) : null}
    </div>
  );

  return (
    <section className={cn("overflow-hidden pt-16 md:pt-24", className)}>
      <div className="container mx-auto">
        <div className="relative flex flex-col items-center text-center">
          <motion.h1
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease }}
            className="max-w-5xl text-5xl leading-[0.9] font-semibold tracking-tighter text-foreground md:text-7xl lg:text-8xl"
          >
            {heading}
          </motion.h1>

          <div className="mt-8 flex max-w-md flex-col items-center gap-6 lg:hidden">
            <p className="text-muted-foreground">{description}</p>
            {buttons}
          </div>

          <div className="relative mt-12 h-[460px] w-full md:h-[540px] lg:-mt-2 lg:h-[560px]">
            <motion.div
              initial={reduce ? false : { opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.6, ease }}
              className="absolute bottom-24 left-0 hidden max-w-xs text-left lg:block"
            >
              <p className="text-lg text-muted-foreground">{description}</p>
            </motion.div>
            <motion.div
              initial={reduce ? false : { opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.7, ease }}
              className="absolute right-0 bottom-24 hidden lg:block"
            >
              {buttons}
            </motion.div>

            <motion.div
              initial={reduce ? false : { y: 320 }}
              animate={{ y: 0 }}
              transition={{ duration: 1.3, delay: 0.25, ease }}
              className="absolute top-0 left-1/2 z-10 w-[290px] -translate-x-1/2 md:w-[320px]"
            >
              <div className="rounded-[3.25rem] bg-zinc-900 p-3 shadow-2xl ring-1 ring-zinc-700">
                <div className="relative flex aspect-[9/19] flex-col overflow-hidden rounded-[2.5rem] bg-white text-left text-zinc-950">
                  <div className="absolute top-3 left-1/2 h-6 w-24 -translate-x-1/2 rounded-full bg-zinc-900" />
                  <div className="flex items-center justify-between px-7 pt-4 text-xs font-semibold">
                    <span>9:41</span>
                    <span className="flex gap-1">
                      <span className="size-1.5 rounded-full bg-zinc-950" />
                      <span className="size-1.5 rounded-full bg-zinc-950" />
                      <span className="size-1.5 rounded-full bg-zinc-400" />
                    </span>
                  </div>
                  <div className="flex items-center justify-between px-5 pt-6">
                    <span className="text-lg font-semibold tracking-tight">
                      {storeName}
                    </span>
                    <span className="relative">
                      <ShoppingBag className="size-5" />
                      <span className="absolute -top-1.5 -right-1.5 flex size-4 items-center justify-center rounded-full bg-orange-500 text-[10px] font-semibold text-white">
                        2
                      </span>
                    </span>
                  </div>
                  <div className="mx-5 mt-4 flex items-center gap-2 rounded-full bg-zinc-100 px-4 py-2.5 text-xs text-zinc-500">
                    <Search className="size-3.5" />
                    Search trainers
                  </div>
                  <div className="relative mx-5 mt-4 aspect-square overflow-hidden rounded-3xl bg-zinc-100">
                    <AnimatePresence initial={false}>
                      <motion.img
                        key={product.image.src}
                        src={product.image.src}
                        alt={product.image.alt}
                        initial={reduce ? false : { opacity: 0, x: 40 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -40 }}
                        transition={{ duration: 0.6, ease }}
                        className="absolute inset-0 size-full object-cover"
                      />
                    </AnimatePresence>
                    <span className="absolute top-3 left-3 rounded-full bg-white px-2.5 py-1 text-[10px] font-semibold">
                      New this week
                    </span>
                  </div>
                  <div className="mt-4 flex items-start justify-between px-5">
                    <div>
                      <p className="text-base font-semibold">{product.name}</p>
                      <p className="text-xs text-zinc-500">{product.colour}</p>
                    </div>
                    <p className="text-base font-semibold">{product.price}</p>
                  </div>
                  <div className="mt-3 flex gap-1.5 px-5">
                    {products.map((item, i) => (
                      <span
                        key={item.name}
                        className={cn(
                          "h-1 rounded-full transition-all duration-500",
                          i === index ? "w-6 bg-zinc-950" : "w-2 bg-zinc-300",
                        )}
                      />
                    ))}
                  </div>
                  <div className="mx-5 mt-5 rounded-full bg-zinc-950 py-3 text-center text-sm font-semibold text-white">
                    Add to bag
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export { Hero707 };
