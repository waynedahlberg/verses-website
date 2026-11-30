"use client";

import Link from "next/link";
import { Pause, Play } from "lucide-react";
import { useReducedMotion } from "motion/react";
import {
  type ComponentRef,
  type ReactNode,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { cn } from "cn";

interface AudioPlayer8Props {
  title: string;
  author: string;
  blurb: string;
  details: string[];
  cover: { background: string; foreground: string; accent: string };
  sampleLabel: string;
  excerpt: string;
  narrator: { name: string; bio: string; avatar?: string };
  primaryAction: { label: string; href: string };
  secondaryAction: { label: string; href: string };
  /** Optional sample recording. Without it the sample runs on a simulated clock. */
  audioSrc?: string;
  className?: string;
}

type Props = Partial<AudioPlayer8Props>;

const defaultProps: AudioPlayer8Props = {
  title: "The Tidewater Year",
  author: "Annika Hollis",
  blurb:
    "One spring the sea pulls back from a small northern island and keeps going. An eleven year old girl follows it out, day after day, and finds the village she thought she knew written into the sand.",
  details: ["Unabridged", "11 hr 24 min", "Released 6 March"],
  cover: {
    background: "#b9cbb8",
    foreground: "#1f3a2c",
    accent: "#8fab90",
  },
  sampleLabel: "Chapter One",
  excerpt:
    "The tide went out further that spring than anyone on the island could remember. It left the boats lying on their sides like tired dogs, and it uncovered things that had been under water since our grandparents were young: a cart wheel, a church bell with no tongue, a line of posts marching out towards the horizon. My mother said the sea was taking a breath. My father said nothing at all, which was worse. I was eleven, and I walked out along those posts every morning before school, a little further each day, until I could turn round and see the whole village small and bright behind me.",
  narrator: {
    name: "Saoirse Lennon",
    bio: "Actor and narrator of more than forty novels.",
    avatar:
      "https://cdn.shadcnblocks.com/shadcnblocks/image-set/modern/avatars/photos/avatar13.jpg",
  },
  primaryAction: { label: "Get the audiobook", href: "#" },
  secondaryAction: { label: "Read the first chapter", href: "#" },
};

const BARS = 64;

const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max);

const formatTime = (seconds: number) => {
  const s = Math.max(0, Math.floor(seconds));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const ss = String(s % 60).padStart(2, "0");
  return h ? `${h}:${String(m).padStart(2, "0")}:${ss}` : `${m}:${ss}`;
};

interface PlaybackOptions {
  duration: number;
  src?: string;
  trackKey: string | number;
  reduce: boolean | null;
  onEnded?: () => boolean | void;
}

// A clock that drives the UI. With `src` it follows a real <audio>
// element; without it, requestAnimationFrame advances a simulated time.
const usePlayback = ({
  duration,
  src,
  trackKey,
  reduce,
  onEnded,
}: PlaybackOptions) => {
  const audioRef = useRef<ComponentRef<"audio">>(null);
  const timeRef = useRef(0);
  const keyRef = useRef(trackKey);
  const endedRef = useRef(onEnded);
  const [time, setTime] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [rate, setRate] = useState(1);
  const [mediaDuration, setMediaDuration] = useState<number | null>(null);
  const total = src && mediaDuration ? mediaDuration : duration;

  useEffect(() => {
    endedRef.current = onEnded;
  }, [onEnded]);

  useEffect(() => {
    if (keyRef.current === trackKey) return;
    keyRef.current = trackKey;
    timeRef.current = 0;
    setTime(0);
    setMediaDuration(null);
  }, [trackKey]);

  useEffect(() => {
    if (src || !playing) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const next = Math.min(
        timeRef.current + ((now - last) / 1000) * rate,
        total,
      );
      last = now;
      timeRef.current = next;
      setTime(next);
      if (next >= total) {
        if (endedRef.current?.() !== true) setPlaying(false);
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [src, playing, rate, total, trackKey]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!src || !audio) return;
    if (playing) audio.play().catch(() => setPlaying(false));
    else audio.pause();
  }, [src, playing]);

  useEffect(() => {
    if (audioRef.current) audioRef.current.playbackRate = rate;
  }, [rate, src]);

  // Start shortly after mount so the guide is visibly playing.
  useEffect(() => {
    if (reduce) {
      setPlaying(false);
      return;
    }
    if (src || reduce === null) return;
    const timer = setTimeout(() => setPlaying(true), 700);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduce]);

  const seek = useCallback(
    (value: number) => {
      const next = clamp(value, 0, total);
      timeRef.current = next;
      setTime(next);
      if (src && audioRef.current) audioRef.current.currentTime = next;
    },
    [src, total],
  );

  const toggle = () => {
    if (!playing && timeRef.current >= total) seek(0);
    setPlaying((value) => !value);
  };

  const audio: ReactNode = src ? (
    <audio
      ref={audioRef}
      src={src}
      preload="metadata"
      className="hidden"
      onLoadedMetadata={(event) =>
        setMediaDuration(event.currentTarget.duration)
      }
      onTimeUpdate={(event) => {
        timeRef.current = event.currentTarget.currentTime;
        setTime(event.currentTarget.currentTime);
      }}
      onEnded={() => {
        if (endedRef.current?.() !== true) setPlaying(false);
      }}
    />
  ) : null;

  return {
    time,
    total,
    playing,
    setPlaying,
    toggle,
    rate,
    setRate,
    seek,
    audio,
  };
};

// Word start times, with short pauses after commas and full stops.
const buildWords = (text: string) => {
  let t = 0.4;
  const words = text.split(/\s+/).map((word) => {
    const start = t;
    t += 0.24 + word.length * 0.035;
    if (/[,;:]$/.test(word)) t += 0.25;
    if (/[.!?]$/.test(word)) t += 0.5;
    return { word, start };
  });
  return { words, duration: t + 0.6 };
};

// A fixed, natural looking waveform so it renders the same everywhere.
const waveform = Array.from({ length: BARS }, (_, i) => {
  const v =
    Math.abs(Math.sin(i * 1.73) * 0.6 + Math.sin(i * 0.41) * 0.4) * 0.75 + 0.25;
  return Math.round(Math.min(v, 1) * 100) / 100;
});

interface WaveformProps {
  value: number;
  max: number;
  onSeek: (value: number) => void;
  label: string;
}

const Waveform = ({ value, max, onSeek, label }: WaveformProps) => {
  const ref = useRef<ComponentRef<"div">>(null);
  const [dragging, setDragging] = useState(false);
  const progress = max > 0 ? clamp(value / max, 0, 1) : 0;

  const seekFrom = (clientX: number) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    onSeek(clamp((clientX - rect.left) / rect.width, 0, 1) * max);
  };

  return (
    <div
      ref={ref}
      role="slider"
      tabIndex={0}
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={Math.round(max)}
      aria-valuenow={Math.round(value)}
      aria-valuetext={`${formatTime(value)} of ${formatTime(max)}`}
      onPointerDown={(event) => {
        event.currentTarget.setPointerCapture(event.pointerId);
        setDragging(true);
        seekFrom(event.clientX);
      }}
      onPointerMove={(event) => dragging && seekFrom(event.clientX)}
      onPointerUp={() => setDragging(false)}
      onPointerCancel={() => setDragging(false)}
      onKeyDown={(event) => {
        const steps: Record<string, number> = {
          ArrowRight: value + 5,
          ArrowUp: value + 5,
          ArrowLeft: value - 5,
          ArrowDown: value - 5,
          Home: 0,
          End: max,
        };
        if (event.key in steps) {
          event.preventDefault();
          onSeek(clamp(steps[event.key], 0, max));
        }
      }}
      className="flex h-12 cursor-pointer touch-none items-center gap-[2px] rounded-md outline-none focus-visible:ring-4 focus-visible:ring-ring/40 sm:gap-[3px]"
    >
      {waveform.map((height, i) => {
        const filled = (i + 0.5) / BARS <= progress;
        return (
          <span
            key={i}
            className={cn(
              "flex-1 rounded-full transition-colors duration-200",
              filled ? "bg-foreground" : "bg-foreground/15",
            )}
            style={{ height: `${height * 100}%` }}
          />
        );
      })}
    </div>
  );
};

const AudioPlayer8 = (props: Props) => {
  const {
    title,
    author,
    blurb,
    details,
    cover,
    sampleLabel,
    excerpt,
    narrator,
    primaryAction,
    secondaryAction,
    audioSrc,
    className,
  } = { ...defaultProps, ...props };
  const reduce = useReducedMotion();
  const { words, duration } = useMemo(() => buildWords(excerpt), [excerpt]);

  const player = usePlayback({
    duration,
    src: audioSrc,
    trackKey: "sample",
    reduce,
  });

  // With a real recording the word timings are stretched to fit it.
  const scale = player.total / duration;
  const spoken = words.reduce(
    (count, w, i) => (player.time >= w.start * scale ? i + 1 : count),
    0,
  );

  return (
    <section className={cn("w-full bg-background py-16 md:py-24", className)}>
      {player.audio}
      <div className="container mx-auto px-6">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div className="flex items-center justify-center rounded-2xl bg-muted px-6 py-12 sm:py-16">
            <div className="relative w-48 sm:w-60 lg:w-72">
              <div className="absolute inset-y-1.5 right-[-10px] left-4 rounded-r-sm border border-foreground/10 bg-background" />
              <div className="absolute inset-y-1 right-[-5px] left-4 rounded-r-sm border border-foreground/10 bg-background" />
              <div
                className="relative aspect-[2/3] overflow-hidden rounded-l-[3px] rounded-r-sm shadow-sm"
                style={{
                  backgroundColor: cover.background,
                  color: cover.foreground,
                }}
                role="img"
                aria-label={`Cover of ${title} by ${author}`}
              >
                <div className="absolute inset-y-0 left-0 w-3 bg-black/10" />
                <div className="absolute inset-y-0 left-3 w-px bg-white/30" />
                <div className="absolute inset-y-0 left-[15px] w-px bg-black/5" />
                <svg
                  viewBox="0 0 200 80"
                  className="absolute inset-x-0 bottom-[18%] w-full"
                  aria-hidden
                >
                  {[0, 1, 2, 3, 4].map((row) => (
                    <path
                      key={row}
                      d={`M-10 ${14 + row * 13}q15 -7 30 0t30 0t30 0t30 0t30 0t30 0t30 0`}
                      fill="none"
                      stroke={cover.accent}
                      strokeWidth={2.5}
                      strokeLinecap="round"
                    />
                  ))}
                </svg>
                <div className="relative flex h-full flex-col justify-between p-5 pl-7">
                  <p className="font-sans text-3xl leading-[0.95] font-semibold tracking-tight sm:text-4xl lg:text-5xl">
                    {title}
                  </p>
                  <p className="text-xs font-medium tracking-wide">{author}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="min-w-0">
            <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
              {title}
            </h2>
            <p className="mt-2 text-lg text-muted-foreground">{author}</p>
            <p className="mt-5 max-w-xl text-muted-foreground">{blurb}</p>
            <p className="mt-4 text-sm text-muted-foreground">
              {details.join(" · ")}
            </p>

            <div className="mt-8 rounded-xl border bg-card p-4 sm:p-6">
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={player.toggle}
                  aria-label={player.playing ? "Pause sample" : "Play sample"}
                  className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition-opacity hover:opacity-90 focus-visible:ring-4 focus-visible:ring-ring/40 focus-visible:outline-none"
                >
                  {player.playing ? (
                    <Pause className="size-5 fill-current" />
                  ) : (
                    <Play className="size-5 translate-x-px fill-current" />
                  )}
                </button>
                <div className="min-w-0 flex-1">
                  <p className="font-medium">Listen to a sample</p>
                  <p className="text-sm text-muted-foreground">{sampleLabel}</p>
                </div>
                <p className="text-sm text-muted-foreground tabular-nums">
                  {formatTime(player.time)} / {formatTime(player.total)}
                </p>
              </div>

              <div className="mt-5">
                <Waveform
                  value={player.time}
                  max={player.total}
                  onSeek={player.seek}
                  label="Seek in sample"
                />
              </div>

              <blockquote className="mt-6 border-l-2 border-rule pl-4 font-sans text-base leading-[1.55] sm:text-lg">
                <p aria-label={excerpt}>
                  {words.map((w, i) => (
                    <span
                      key={i}
                      aria-hidden
                      className={cn(
                        "transition-colors duration-300",
                        i < spoken
                          ? "text-foreground"
                          : "text-muted-foreground/45",
                      )}
                    >
                      {w.word}{" "}
                    </span>
                  ))}
                </p>
              </blockquote>

              <div className="mt-6 flex items-center gap-3 border-t pt-5">
                {narrator.avatar ? (
                  <img
                    src={narrator.avatar}
                    alt=""
                    className="size-10 rounded-full object-cover"
                  />
                ) : null}
                <div className="min-w-0 text-sm">
                  <p className="font-medium">{narrator.name}</p>
                  <p className="text-muted-foreground">{narrator.bio}</p>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link
                href={primaryAction.href}
                className="inline-flex h-10 items-center rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:ring-4 focus-visible:ring-ring/40 focus-visible:outline-none"
              >
                {primaryAction.label}
              </Link>
              <Link
                href={secondaryAction.href}
                className="text-sm font-medium text-link underline underline-offset-2 focus-visible:outline-none"
              >
                {secondaryAction.label}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export { AudioPlayer8 };
