"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useEffect, useRef } from "react";
import { cn } from "cn";

import { Button } from "@/components/ui/button";

type Props = Partial<Cta68Props>;

interface Cta68Props {
  heading: string;
  description: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryHref: string;
  videoSrc: string;
  videoPoster?: string;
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
  secondaryLabel: "Download for desktop",
  secondaryHref: "#",
  videoSrc:
    "https://res.cloudinary.com/dewmpixcd/video/upload/v1796021029/verses-website/verses-hero-vbv-dark_kzyyfk.mp4",
  videoPoster:
    "https://res.cloudinary.com/dewmpixcd/video/upload/so_0,f_jpg,q_auto/v1796021029/verses-website/verses-hero-vbv-dark_kzyyfk.jpg",
};

const PhoneDemo = ({ src, poster }: { src: string; poster?: string }) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const play = () => {
      if (motion.matches) {
        video.pause();
        return;
      }
      void video.play().catch(() => {});
    };
    const restart = () => {
      video.currentTime = 0;
      play();
    };
    play();
    video.addEventListener("ended", restart);
    motion.addEventListener("change", play);
    return () => {
      video.removeEventListener("ended", restart);
      motion.removeEventListener("change", play);
    };
  }, [src]);

  return (
    <div
      aria-hidden="true"
      className="relative mx-auto h-[400px] w-[280px] self-end overflow-hidden sm:h-[440px] sm:w-[300px] lg:mt-12"
    >
      <div className="relative aspect-[1530/3036] w-full">
        <div
          className="absolute overflow-hidden rounded-[13.3%/6.2%]"
          style={screenBox}
        >
          <div className="absolute inset-0 bg-black" />
          <video
            ref={videoRef}
            src={src}
            poster={poster}
            muted
            playsInline
            preload="auto"
            className="absolute inset-0 size-full object-cover object-top"
          />
        </div>
        <img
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
    secondaryLabel,
    secondaryHref,
    videoSrc,
    videoPoster,
    qr,
    className,
  } = { ...defaultProps, ...props };

  return (
    <section className={cn("w-full bg-background py-16 md:py-24", className)}>
      <div className="container mx-auto px-6">
        <div className="relative grid overflow-hidden rounded-3xl bg-blue-600 text-white lg:grid-cols-[1.1fr_1fr]">
          <div className="flex max-w-xl flex-col gap-6 px-6 pt-12 pb-10 sm:px-10 md:pt-16 lg:py-20 lg:pr-0 lg:pl-14">
            <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">
              {heading}
            </h2>
            <p className="text-lg text-white/85">{description}</p>
            <div className="flex flex-wrap gap-3">
              <Button
                size="lg"
                className="bg-white text-blue-700 hover:bg-white/90"
                render={<Link href={primaryHref} />}
                nativeButton={false}
              >
                {primaryLabel}
                <ArrowRight />
              </Button>
              <Button
                size="lg"
                variant="ghost"
                className="text-white hover:bg-white/15 hover:text-white"
                render={<Link href={secondaryHref} />}
                nativeButton={false}
              >
                {secondaryLabel}
              </Button>
            </div>
            {qr ? (
              <div className="flex flex-col items-start gap-3">
                <div className="rounded-lg border border-white/20 bg-white p-3">
                  <img
                    src={qr.src}
                    alt={qr.alt}
                    width={160}
                    height={160}
                    className="size-36 sm:size-40"
                  />
                </div>
                {qr.caption ? (
                  <p className="text-sm text-white/85">{qr.caption}</p>
                ) : null}
              </div>
            ) : null}
          </div>

          <PhoneDemo src={videoSrc} poster={videoPoster} />
        </div>
      </div>
    </section>
  );
};

export { Cta68 };
