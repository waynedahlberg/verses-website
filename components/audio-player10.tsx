"use client";

import { motion } from "motion/react";
import {
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Volume1,
  Volume2,
  VolumeX,
} from "lucide-react";
import type { ComponentRef } from "react";
import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "cn";

type CoverShape = "circle" | "arch" | "ring" | "half";

interface Cover {
  bg: string;
  fg: string;
  shape: CoverShape;
  label: string;
}

interface LyricLine {
  // Start time in seconds. An empty text marks an instrumental gap.
  time: number;
  text: string;
}

interface Track {
  title: string;
  artist: string;
  duration: number;
  cover: Cover;
  lyrics?: LyricLine[];
  audioSrc?: string;
}

interface AudioPlayer10Props {
  queueName: string;
  tracks: Track[];
  className?: string;
}

type Props = Partial<AudioPlayer10Props>;

type Panel = "lyrics" | "queue";

const defaultProps: AudioPlayer10Props = {
  queueName: "Sunday Drive",
  tracks: [
    {
      title: "Window Seat",
      artist: "Ada Quinn",
      duration: 112,
      cover: {
        bg: "bg-orange-500",
        fg: "text-orange-950",
        shape: "circle",
        label: "Long Way Round",
      },
      lyrics: [
        { time: 0, text: "" },
        { time: 4.5, text: "I took the early train to nowhere in particular" },
        { time: 8.5, text: "Counting fences as the morning came in slow" },
        {
          time: 12.5,
          text: "You said the city keeps its secrets in the windows",
        },
        { time: 16.5, text: "So I kept my forehead pressed against the glass" },
        { time: 20.5, text: "And every station sang a name I didn't know" },
        { time: 25, text: "Hold on, hold on to the window seat" },
        { time: 29, text: "Let the fields go running by like they're late" },
        { time: 33, text: "Hold on, I'll be home before you sleep" },
        { time: 37, text: "With a pocket full of nothing and a song" },
        { time: 41.5, text: "" },
        { time: 49, text: "There's a woman with a bicycle and roses" },
        { time: 53, text: "And a boy who's drawing tigers on his hand" },
        {
          time: 57,
          text: "I keep thinking you would like them, you'd have stories",
        },
        {
          time: 61,
          text: "You'd have names for all the towns we never planned",
        },
        { time: 65.5, text: "Hold on, hold on to the window seat" },
        {
          time: 69.5,
          text: "Let the light come pouring in across the carriage",
        },
        { time: 74, text: "Hold on, I'll be home before you sleep" },
        { time: 78, text: "And I'll tell you everywhere I've been" },
        { time: 82.5, text: "" },
        { time: 90, text: "The last stop is always the beginning" },
        { time: 94.5, text: "Hold on, hold on" },
        { time: 99, text: "I'll be home before you sleep" },
      ],
    },
    {
      title: "Glasshouse",
      artist: "Theo Banks",
      duration: 203,
      cover: {
        bg: "bg-sky-500",
        fg: "text-sky-950",
        shape: "arch",
        label: "Glasshouse",
      },
    },
    {
      title: "Orange Peel",
      artist: "The Saltwater Club",
      duration: 187,
      cover: {
        bg: "bg-lime-300",
        fg: "text-lime-950",
        shape: "ring",
        label: "Orange Peel",
      },
    },
    {
      title: "Ferris Wheel",
      artist: "Nina Coles",
      duration: 226,
      cover: {
        bg: "bg-rose-400",
        fg: "text-rose-950",
        shape: "half",
        label: "Fairground",
      },
    },
    {
      title: "Motorway Lights",
      artist: "Sam Ojo",
      duration: 241,
      cover: {
        bg: "bg-amber-300",
        fg: "text-amber-950",
        shape: "circle",
        label: "Motorway Lights",
      },
    },
    {
      title: "Postcards",
      artist: "Ada Quinn",
      duration: 198,
      cover: {
        bg: "bg-violet-500",
        fg: "text-violet-950",
        shape: "arch",
        label: "Long Way Round",
      },
    },
  ],
};

const clamp = (n: number, min: number, max: number) =>
  Math.min(max, Math.max(min, n));

const formatTime = (seconds: number) => {
  const s = Math.max(0, Math.floor(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
};

// Drives playback from a real <audio> element when a source is set,
// otherwise from a requestAnimationFrame clock so the UI works without media.
const usePlayback = ({
  duration,
  audioSrc,
  volume,
  onEnded,
}: {
  duration: number;
  audioSrc?: string;
  volume: number;
  onEnded: () => void;
}) => {
  const audioRef = useRef<ComponentRef<"audio">>(null);
  const timeRef = useRef(0);
  const endedRef = useRef(onEnded);
  const [time, setTime] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    endedRef.current = onEnded;
  }, [onEnded]);

  useEffect(() => {
    if (!playing || audioSrc) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const next = Math.min(duration, timeRef.current + (now - last) / 1000);
      last = now;
      timeRef.current = next;
      setTime(next);
      if (next >= duration) endedRef.current();
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, duration, audioSrc]);

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume;
  }, [volume, audioSrc]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !audioSrc) return;
    if (playing) audio.play().catch(() => setPlaying(false));
    else audio.pause();
  }, [playing, audioSrc]);

  // Simulated playback starts on its own so the lyrics advance in previews.
  useEffect(() => {
    if (audioSrc) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setTimeout(() => setPlaying(true), 500);
    return () => window.clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const seek = useCallback(
    (seconds: number, max = duration) => {
      const next = clamp(seconds, 0, max);
      timeRef.current = next;
      setTime(next);
      if (audioSrc && audioRef.current) audioRef.current.currentTime = next;
    },
    [duration, audioSrc],
  );

  const audioTag = audioSrc ? (
    <audio
      ref={audioRef}
      src={audioSrc}
      preload="metadata"
      onLoadedMetadata={(e) => {
        e.currentTarget.currentTime = timeRef.current;
        if (playing) e.currentTarget.play().catch(() => setPlaying(false));
      }}
      onTimeUpdate={(e) => {
        timeRef.current = e.currentTarget.currentTime;
        setTime(e.currentTarget.currentTime);
      }}
      onEnded={() => endedRef.current()}
      className="hidden"
    />
  ) : null;

  return { time, timeRef, playing, setPlaying, seek, audioTag };
};

const Range = ({
  value,
  max,
  onChange,
  label,
  valueText,
  step,
  className,
}: {
  value: number;
  max: number;
  onChange: (value: number) => void;
  label: string;
  valueText: (value: number) => string;
  step: number;
  className?: string;
}) => {
  const ref = useRef<ComponentRef<"div">>(null);
  const [dragValue, setDragValue] = useState<number | null>(null);
  const shown = dragValue ?? value;
  const pct = max > 0 ? (shown / max) * 100 : 0;

  const fromClientX = (clientX: number) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return 0;
    return clamp((clientX - rect.left) / rect.width, 0, 1) * max;
  };

  return (
    <div
      ref={ref}
      role="slider"
      tabIndex={0}
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={Math.round(max * 100) / 100}
      aria-valuenow={Math.round(shown * 100) / 100}
      aria-valuetext={valueText(shown)}
      className={cn(
        "group relative flex h-5 cursor-pointer touch-none items-center outline-none select-none",
        className,
      )}
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        setDragValue(fromClientX(e.clientX));
      }}
      onPointerMove={(e) => {
        if (dragValue === null) return;
        const next = fromClientX(e.clientX);
        setDragValue(next);
        if (step < 1) onChange(next);
      }}
      onPointerUp={(e) => {
        if (dragValue === null) return;
        onChange(fromClientX(e.clientX));
        setDragValue(null);
      }}
      onPointerCancel={() => setDragValue(null)}
      onKeyDown={(e) => {
        if (["ArrowLeft", "ArrowDown"].includes(e.key)) {
          e.preventDefault();
          onChange(clamp(value - step, 0, max));
        } else if (["ArrowRight", "ArrowUp"].includes(e.key)) {
          e.preventDefault();
          onChange(clamp(value + step, 0, max));
        } else if (e.key === "Home") {
          e.preventDefault();
          onChange(0);
        } else if (e.key === "End") {
          e.preventDefault();
          onChange(max);
        }
      }}
    >
      <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-border">
        <div
          className="absolute inset-y-0 left-0 bg-foreground"
          style={{ width: `${pct}%` }}
        />
      </div>
      <span
        aria-hidden
        className="absolute top-1/2 size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-foreground opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 group-focus-visible:ring-2 group-focus-visible:ring-ring"
        style={{ left: `${pct}%` }}
      />
    </div>
  );
};

const ShapeMark = ({ shape }: { shape: CoverShape }) => {
  switch (shape) {
    case "circle":
      return (
        <span className="absolute -right-[12%] -bottom-[12%] size-[62%] rounded-full bg-current opacity-90" />
      );
    case "arch":
      return (
        <span className="absolute right-[12%] bottom-0 h-[52%] w-[44%] rounded-t-full bg-current opacity-90" />
      );
    case "ring":
      return (
        <span className="absolute right-[10%] bottom-[10%] size-[44%] rounded-full border-[7cqw] border-current opacity-90" />
      );
    case "half":
      return (
        <span className="absolute inset-x-0 bottom-0 h-[38%] bg-current opacity-90" />
      );
  }
};

const TypeCover = ({
  cover,
  showLabel,
  className,
}: {
  cover: Cover;
  showLabel?: boolean;
  className?: string;
}) => (
  <div
    aria-hidden
    className={cn(
      "@container relative overflow-hidden",
      cover.bg,
      cover.fg,
      className,
    )}
  >
    <ShapeMark shape={cover.shape} />
    {showLabel && (
      <span className="absolute inset-x-[8%] top-[7%] text-[15cqw] leading-[0.92] font-bold tracking-tight">
        {cover.label}
      </span>
    )}
  </div>
);

const InstrumentalDots = ({ active }: { active: boolean }) => (
  <span className="flex h-9 items-center gap-2" aria-label="Instrumental">
    {[0, 1, 2].map((i) =>
      active ? (
        <motion.span
          key={`a${i}`}
          className="size-3 rounded-full bg-foreground"
          animate={{ opacity: [0.25, 1, 0.25], scale: [0.8, 1.1, 0.8] }}
          transition={{
            duration: 1.2,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.2,
          }}
        />
      ) : (
        <span
          key={`s${i}`}
          className="size-3 rounded-full bg-current opacity-60"
        />
      ),
    )}
  </span>
);

const iconButton =
  "flex size-10 items-center justify-center rounded-full text-foreground transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none";

const AudioPlayer10 = (props: Props) => {
  const { queueName, tracks, className } = { ...defaultProps, ...props };

  const [current, setCurrent] = useState(0);
  const [panel, setPanel] = useState<Panel>("lyrics");
  const [volume, setVolume] = useState(0.7);
  const [muted, setMuted] = useState(false);
  const lyricsRef = useRef<ComponentRef<"div">>(null);
  const lineRefs = useRef<(ComponentRef<"li"> | null)[]>([]);
  const track = tracks[current];
  const lyrics = track.lyrics ?? [];

  const playback = usePlayback({
    duration: track.duration,
    audioSrc: track.audioSrc,
    volume: muted ? 0 : volume,
    onEnded: () => goTo((current + 1) % tracks.length, true),
  });
  const { time, timeRef, playing, setPlaying, seek, audioTag } = playback;

  function goTo(index: number, autoplay = true) {
    setCurrent(index);
    seek(0, tracks[index].duration);
    if (autoplay) setPlaying(true);
  }

  const previous = () => {
    if (timeRef.current > 3) {
      seek(0);
      return;
    }
    goTo(current === 0 ? tracks.length - 1 : current - 1, playing);
  };

  let activeLine = -1;
  for (let i = 0; i < lyrics.length; i++) {
    if (lyrics[i].time <= time) activeLine = i;
    else break;
  }

  // Keep the active line roughly a third of the way down the lyrics panel.
  useEffect(() => {
    if (panel !== "lyrics") return;
    const box = lyricsRef.current;
    const line = lineRefs.current[Math.max(activeLine, 0)];
    if (!box || !line) return;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    box.scrollTo({
      top: Math.max(0, line.offsetTop - box.clientHeight / 3),
      behavior: reduce ? "auto" : "smooth",
    });
  }, [activeLine, panel, current]);

  const effectiveVolume = muted ? 0 : volume;
  const VolumeIcon =
    effectiveVolume === 0 ? VolumeX : effectiveVolume < 0.5 ? Volume1 : Volume2;

  const upNext = tracks
    .map((t, i) => ({ t, i }))
    .slice(current + 1)
    .concat(tracks.map((t, i) => ({ t, i })).slice(0, current));

  return (
    <section className={cn("py-16 md:py-24", className)}>
      {audioTag}
      <div className="container mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-8 rounded-2xl border bg-card p-4 sm:p-6 md:p-8 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:gap-12">
          <div className="mx-auto w-full max-w-sm lg:max-w-none">
            <TypeCover
              cover={track.cover}
              showLabel
              className="aspect-square w-full rounded-xl"
            />
            <div className="mt-6">
              <h2 className="truncate text-2xl font-semibold tracking-tight md:text-3xl">
                {track.title}
              </h2>
              <p className="mt-1 truncate text-muted-foreground">
                {track.artist} · {track.cover.label}
              </p>
            </div>

            <div className="mt-5">
              <Range
                label="Seek"
                value={time}
                max={track.duration}
                step={5}
                onChange={(v) => seek(v)}
                valueText={(v) =>
                  `${formatTime(v)} of ${formatTime(track.duration)}`
                }
              />
              <div className="mt-1 flex justify-between text-xs text-muted-foreground tabular-nums">
                <span>{formatTime(time)}</span>
                <span>-{formatTime(track.duration - time)}</span>
              </div>
            </div>

            <div className="mt-3 flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={previous}
                aria-label="Previous track"
                className={iconButton}
              >
                <SkipBack className="size-5 fill-current" />
              </button>
              <button
                type="button"
                onClick={() => setPlaying(!playing)}
                aria-label={playing ? "Pause" : "Play"}
                className="flex size-14 items-center justify-center rounded-full bg-foreground text-background transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
              >
                {playing ? (
                  <Pause className="size-6 fill-current" />
                ) : (
                  <Play className="ml-0.5 size-6 fill-current" />
                )}
              </button>
              <button
                type="button"
                onClick={() => goTo((current + 1) % tracks.length, playing)}
                aria-label="Next track"
                className={iconButton}
              >
                <SkipForward className="size-5 fill-current" />
              </button>
            </div>

            <div className="mt-5 flex items-center gap-2">
              <button
                type="button"
                onClick={() => setMuted((m) => !m)}
                aria-label={muted ? "Unmute" : "Mute"}
                className={cn(iconButton, "size-8 text-muted-foreground")}
              >
                <VolumeIcon className="size-4" />
              </button>
              <Range
                label="Volume"
                value={effectiveVolume}
                max={1}
                step={0.05}
                onChange={(v) => {
                  setVolume(v);
                  setMuted(v === 0);
                }}
                valueText={(v) => `${Math.round(v * 100)}%`}
                className="flex-1"
              />
            </div>
          </div>

          <div className="flex min-w-0 flex-col">
            <div
              role="tablist"
              aria-label="Side panel"
              className="flex gap-1 self-start rounded-full bg-muted p-1"
            >
              {(
                [
                  ["lyrics", "Lyrics"],
                  ["queue", "Up Next"],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  id={`audio-player10-tab-${id}`}
                  aria-selected={panel === id}
                  aria-controls={`audio-player10-panel-${id}`}
                  tabIndex={panel === id ? 0 : -1}
                  onClick={() => setPanel(id)}
                  onKeyDown={(e) => {
                    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
                      e.preventDefault();
                      const next = id === "lyrics" ? "queue" : "lyrics";
                      setPanel(next);
                      document
                        .getElementById(`audio-player10-tab-${next}`)
                        ?.focus();
                    }
                  }}
                  className={cn(
                    "rounded-full px-4 py-1.5 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                    panel === id
                      ? "bg-background text-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {label}
                </button>
              ))}
            </div>

            {panel === "lyrics" ? (
              <div
                ref={lyricsRef}
                id="audio-player10-panel-lyrics"
                role="tabpanel"
                aria-labelledby="audio-player10-tab-lyrics"
                className="relative mt-4 h-[24rem] [scrollbar-width:none] overflow-y-auto md:h-[32rem] [&::-webkit-scrollbar]:hidden"
                style={{
                  maskImage:
                    "linear-gradient(to bottom, transparent, black 10%, black 85%, transparent)",
                }}
              >
                {lyrics.length === 0 ? (
                  <p className="pt-10 text-2xl font-semibold text-muted-foreground">
                    Synced lyrics aren't available for this song yet.
                  </p>
                ) : (
                  <ol className="pt-8 pb-[60%]">
                    {lyrics.map((line, i) => {
                      const active = i === activeLine;
                      const past = i < activeLine;
                      return (
                        <li
                          key={`${line.time}-${i}`}
                          ref={(el) => {
                            lineRefs.current[i] = el;
                          }}
                        >
                          <button
                            type="button"
                            onClick={() => {
                              seek(line.time);
                              setPlaying(true);
                            }}
                            aria-current={active ? "true" : undefined}
                            aria-label={
                              line.text
                                ? `Play from ${formatTime(line.time)}, ${line.text}`
                                : `Play from instrumental at ${formatTime(line.time)}`
                            }
                            className={cn(
                              "block w-full rounded-lg px-2 py-2.5 text-left text-2xl leading-tight tracking-tight transition-colors duration-500 hover:bg-muted/60 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none md:text-[2rem]",
                              active
                                ? "font-bold text-foreground"
                                : past
                                  ? "font-semibold text-muted-foreground"
                                  : "font-semibold text-muted-foreground/45",
                            )}
                          >
                            {line.text ? (
                              line.text
                            ) : (
                              <InstrumentalDots active={active && playing} />
                            )}
                          </button>
                        </li>
                      );
                    })}
                  </ol>
                )}
              </div>
            ) : (
              <div
                id="audio-player10-panel-queue"
                role="tabpanel"
                aria-labelledby="audio-player10-tab-queue"
                className="mt-4 h-[24rem] overflow-y-auto md:h-[32rem]"
              >
                <p className="px-2 text-sm text-muted-foreground">
                  Now playing
                </p>
                <div className="mt-2 flex items-center gap-3 rounded-lg bg-muted/60 px-2 py-2">
                  <TypeCover cover={track.cover} className="size-12 rounded" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium">{track.title}</p>
                    <p className="truncate text-sm text-muted-foreground">
                      {track.artist}
                    </p>
                  </div>
                  <span className="text-sm text-muted-foreground tabular-nums">
                    {formatTime(track.duration)}
                  </span>
                </div>
                <p className="mt-6 px-2 text-sm text-muted-foreground">
                  Next from {queueName}
                </p>
                <ol className="mt-2">
                  {upNext.map(({ t, i }) => (
                    <li key={`${t.title}-${i}`}>
                      <button
                        type="button"
                        onClick={() => goTo(i, true)}
                        aria-label={`Play ${t.title} by ${t.artist}`}
                        className="flex w-full items-center gap-3 rounded-lg px-2 py-2 text-left transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                      >
                        <TypeCover
                          cover={t.cover}
                          className="size-12 rounded"
                        />
                        <span className="min-w-0 flex-1">
                          <span className="block truncate font-medium">
                            {t.title}
                          </span>
                          <span className="block truncate text-sm text-muted-foreground">
                            {t.artist}
                          </span>
                        </span>
                        <span className="text-sm text-muted-foreground tabular-nums">
                          {formatTime(t.duration)}
                        </span>
                      </button>
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export { AudioPlayer10 };
