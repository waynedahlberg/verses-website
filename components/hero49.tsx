import type { ReactNode } from "react";
import Link from "next/link";
import { cn } from "cn";

import { Button } from "@/components/ui/button";
interface Hero49Props {
  badge?: string;
  heading: ReactNode;
  description: string;
  buttons?: {
    primary?: { text: string; url: string };
    secondary?: { text: string; url: string };
  };
  image: { src: string; alt: string };
  phoneImage?: { src: string; alt: string };
  downloadIcon?: { src: string; alt: string };
  className?: string;
}

const Hero49 = ({
  heading = "Master your monetary matters",
  description = "Minimize financial stress and build wealth with our intuitive, AI-enhanced budgeting tool. Our platform analyzes your spending and offers insights for smarter financial decisions.",
  buttons = {
    primary: {
      text: "Get started now",
      url: "#",
    },
  },
  image = {
    src: "https://cdn.shadcnblocks.com/shadcnblocks/block/dashboard/dashboard-mobile-light-1.png",
    alt: "Mobile dashboard showing balance and spending charts",
  },
  downloadIcon,
  className,
}: Hero49Props) => {
  return (
    <section className={cn("overflow-hidden bg-background", className)}>
      <div className="container mx-auto flex flex-col items-center px-4 pt-10">
        <div className="flex max-w-3xl flex-col items-center gap-8 text-center">
          <h1 className="text-5xl font-semibold tracking-tight text-foreground lg:text-7xl">
            {heading}
          </h1>
          <p className="max-w-xl text-xl text-pretty text-quiet">
            {description}
          </p>
          {buttons?.primary && (
            <Button
              className="flex h-fit w-fit items-center gap-2 rounded-full px-8 py-5 text-base font-medium transition-all hover:scale-95"
              render={<Link href={buttons.primary.url} />}
              nativeButton={false}
            >
              {downloadIcon ? (
                <img
                  alt={downloadIcon.alt}
                  loading="lazy"
                  width="44"
                  height="18"
                  decoding="async"
                  src={downloadIcon.src}
                />
              ) : null}
              <span>{buttons.primary.text}</span>
            </Button>
          )}
        </div>
        <div className="relative translate-x-[14.7%]">
          {/* Image inside Iphone */}
          <div className="absolute top-[12%] left-[36.5%]! h-[67%]! w-[31%]! -translate-x-[52%] overflow-hidden rounded-[10px] bg-muted">
            <img
              className="min-h-full min-w-full"
              src={image.src}
              alt={image.alt}
            />
          </div>
          {/* Iphone Image  */}
          <img
            alt=""
            src="https://cdn.shadcnblocks.com/shadcnblocks/block/hero49/iphone.png"
            className="relative z-10"
            loading="lazy"
            width="1008.71"
            height="857"
          />
        </div>
      </div>
    </section>
  );
};

export { Hero49 };
