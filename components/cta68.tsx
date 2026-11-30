import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "cn";
import Image from "next/image";

import { Button } from "@/components/ui/button";

type Props = Partial<Cta68Props>;

interface Cta68Props {
  heading: string;
  description: string;
  primaryLabel: string;
  primaryHref: string;
  screenSrc: string;
  backgroundSrc: string;
  qr?: { src: string; alt: string; caption?: string };
  className?: string;
}

const BEZEL_SRC = "/images/bezel/iphone-bezel.png";
const BEZEL_WIDTH = 1530;
const BEZEL_HEIGHT = 3036;

// Hole in iphone-bezel.png, grown a few pixels so the frame covers the edge.
// The top is the screen above the Dynamic Island, not the island's lower edge.
const SCREEN_LEFT = 112;
const SCREEN_TOP = 112;
const SCREEN_WIDTH = 1305;
const SCREEN_HEIGHT = 2811;

const screenBox = {
  left: `${(SCREEN_LEFT / BEZEL_WIDTH) * 100}%`,
  top: `${(SCREEN_TOP / BEZEL_HEIGHT) * 100}%`,
  width: `${(SCREEN_WIDTH / BEZEL_WIDTH) * 100}%`,
  height: `${(SCREEN_HEIGHT / BEZEL_HEIGHT) * 100}%`,
};

const defaultProps: Cta68Props = {
  heading: "Say it however you like",
  description:
    "Natter is the group chat for voice notes at 2am, quick reactions and plans that actually happen. Free on iPhone and Android.",
  primaryLabel: "Get the app",
  primaryHref: "#",
  screenSrc:
    "https://res.cloudinary.com/dewmpixcd/image/upload/v1796022503/verses-website/homescreen_opt_yvfwu0.webp",
  backgroundSrc:
    "https://res.cloudinary.com/dewmpixcd/image/upload/v1796022945/verses-website/blueprint_ri8opz.webp",
};

const PhoneDemo = ({ src }: { src: string }) => {
  return (
    <div
      aria-hidden="true"
      className="relative z-10 mx-auto h-[400px] w-[280px] self-end overflow-hidden sm:h-[440px] sm:w-[300px] lg:mt-12"
    >
      <div className="relative aspect-[1530/3036] w-full">
        <div
          className="absolute overflow-hidden rounded-[13.3%/6.2%]"
          style={screenBox}
        >
          <Image
            src={src}
            alt=""
            fill
            sizes="300px"
            className="object-cover object-top"
          />
        </div>
        <Image
          src={BEZEL_SRC}
          alt=""
          width={BEZEL_WIDTH}
          height={BEZEL_HEIGHT}
          className="pointer-events-none absolute inset-0 z-10 h-full w-full"
        />
      </div>
    </div>
  );
};

const Cta68 = (props: Props) => {
  const {
    heading,
    description,
    primaryLabel,
    primaryHref,
    screenSrc,
    backgroundSrc,
    qr,
    className,
  } = { ...defaultProps, ...props };

  return (
    <section className={cn("w-full bg-background py-16 md:py-24", className)}>
      <div className="container mx-auto px-6">
        <div className="relative grid overflow-hidden rounded-3xl bg-blue-600 text-white lg:grid-cols-[1.1fr_1fr]">
          <Image
            src={backgroundSrc}
            alt=""
            fill
            sizes="(min-width: 1024px) 72rem, 100vw"
            className="pointer-events-none object-cover opacity-50"
          />
          <div className="relative z-10 flex max-w-xl flex-col gap-6 px-6 pt-12 pb-10 sm:px-10 md:pt-16 lg:py-20 lg:pr-0 lg:pl-14">
            <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">
              {heading}
            </h2>
            <p className="text-lg text-white/85">{description}</p>
            <div className="flex w-full flex-wrap gap-3">
              <Button
                size="lg"
                className="w-full bg-white text-blue-700 hover:bg-white/90 sm:w-auto"
                render={<Link href={primaryHref} />}
                nativeButton={false}
              >
                {primaryLabel}
                <ArrowRight />
              </Button>
            </div>
            {qr ? (
              <div className="flex w-full flex-col items-start gap-3">
                <div className="w-full rounded-lg border border-white/20 bg-white p-3 sm:w-auto">
                  <Image
                    src={qr.src}
                    alt={qr.alt}
                    width={160}
                    height={160}
                    sizes="(min-width: 640px) 160px, 100vw"
                    className="aspect-square h-auto w-full sm:size-40"
                  />
                </div>
                {qr.caption ? (
                  <p className="text-sm text-white/85">{qr.caption}</p>
                ) : null}
              </div>
            ) : null}
          </div>

          <PhoneDemo src={screenSrc} />
        </div>
      </div>
    </section>
  );
};

export { Cta68 };
