import type { RefObject } from "react";
import { BookOpenText, Lock, MicOff, Square } from "lucide-react";
import { CAPTURE_LINES, LESSON, formatElapsed, revealedLines } from "@/lib/lesson.ts";
import { cn } from "@/lib/utils.ts";
import { Block, Tag } from "./app-shell.tsx";
import VoiceMeter from "./voice-meter.tsx";

const ARC_LENGTH = 100;

export default function RecordingScreen({
  elapsedMs,
  micLive,
  analyserRef,
  onEnd,
}: {
  elapsedMs: number;
  micLive: boolean;
  analyserRef: RefObject<AnalyserNode | null>;
  onEnd: () => void;
}) {
  const lines = revealedLines(elapsedMs);
  const activeIndex = lines.length - 1;
  const fullyCaptured =
    lines.length === CAPTURE_LINES.length &&
    lines[activeIndex] === CAPTURE_LINES[activeIndex];
  const captured = lines.filter((l, i) => l === CAPTURE_LINES[i]).length;
  const progress = captured / CAPTURE_LINES.length;

  return (
    <div className="flex flex-1 flex-col gap-3 lg:grid lg:grid-cols-[1fr_1.15fr] lg:content-start lg:gap-5">
      {/* Player card */}
      <Block tone="sky" className="relative overflow-hidden p-0 lg:row-span-2 lg:flex lg:flex-col lg:justify-between">
        <div className="relative p-5 pb-0">
          <div className="flex items-center justify-between">
            <Tag>
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-destructive/60" />
                <span className="relative inline-flex size-2 rounded-full bg-destructive" />
              </span>
              Recording
            </Tag>
            <Tag>
              <Lock className="size-3" /> Private
            </Tag>
          </div>
          <p className="pt-4 text-xs font-bold uppercase tracking-[0.16em] text-accent-foreground/70">
            {LESSON.subject} · Class {LESSON.className}
          </p>
          <h1 className="font-display text-[40px] font-extrabold leading-none tracking-tight text-accent-foreground">
            {LESSON.title}
          </h1>
        </div>

        {/* Arc + meter */}
        <div className="relative mt-2 rounded-t-[60%] bg-primary px-5 pb-5 pt-10 text-primary-foreground">
          <svg viewBox="0 0 200 60" className="absolute inset-x-6 -top-1 h-16 w-[calc(100%-3rem)]" aria-hidden>
            <path
              d="M6 54 Q100 -10 194 54"
              pathLength={ARC_LENGTH}
              fill="none"
              stroke="oklch(1 0 0 / 0.25)"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <path
              d="M6 54 Q100 -10 194 54"
              pathLength={ARC_LENGTH}
              fill="none"
              stroke="white"
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray={ARC_LENGTH}
              strokeDashoffset={ARC_LENGTH * (1 - Math.max(0.04, progress))}
            />
          </svg>

          <p className="text-center font-mono text-6xl font-semibold tabular-nums tracking-tight">
            {formatElapsed(elapsedMs)}
          </p>
          <p className="pt-1 text-center text-xs font-medium text-primary-foreground/80">
            {micLive ? (
              "Hygrasp is quietly capturing today's lesson."
            ) : (
              <span className="inline-flex items-center gap-1.5">
                <MicOff className="size-3.5" /> Demo mode · microphone not connected
              </span>
            )}
          </p>

          <div className="flex items-center justify-between gap-3 pt-4">
            <div className="flex size-14 shrink-0 flex-col items-center justify-center rounded-full bg-white/15 text-xs font-bold">
              <span className="font-display text-lg leading-none">{captured}</span>
              <span className="text-[10px] font-medium opacity-80">of {CAPTURE_LINES.length}</span>
            </div>
            <div className="min-w-0 flex-1 [&_span]:from-white/60 [&_span]:to-white">
              <VoiceMeter analyserRef={analyserRef} active />
            </div>
            <button
              type="button"
              onClick={onEnd}
              aria-label="End Lecture"
              className="flex size-16 shrink-0 cursor-pointer items-center justify-center rounded-full bg-card text-primary shadow-lg ring-4 ring-white/30 transition-transform active:scale-95"
            >
              <Square className="size-6 fill-current" />
            </button>
          </div>
        </div>
      </Block>

      {/* Live capture */}
      <Block tone="white" className="space-y-3">
        <div className="flex items-center justify-between">
          <p className="font-display text-lg font-bold">Live lesson capture</p>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1.5 text-xs font-bold text-accent-foreground">
            <span className="size-2 animate-pulse rounded-full bg-primary" />
            Listening
          </span>
        </div>

        <div className="min-h-44 space-y-2" aria-live="polite">
          {lines.length === 0 && (
            <p className="rounded-2xl bg-muted/70 p-3 text-sm italic text-muted-foreground">
              Waiting for the teacher to begin…
            </p>
          )}
          {lines.map((text, i) => (
            <div
              key={i}
              className={cn(
                "flex gap-3 rounded-2xl p-3",
                i === activeIndex && !fullyCaptured ? "bg-sky-100" : "bg-muted/70",
              )}
            >
              <span className="pt-0.5 font-mono text-[11px] font-semibold text-primary">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="text-[15px] font-medium leading-relaxed">
                {text}
                {i === activeIndex && text.length < CAPTURE_LINES[i].length && (
                  <span className="ml-0.5 inline-block h-4 w-0.5 translate-y-0.5 animate-pulse bg-primary" />
                )}
              </p>
            </div>
          ))}
        </div>
      </Block>

      {/* Script for the judge */}
      <Block tone="cream" className="space-y-2.5">
        <div className="flex items-center gap-2">
          <BookOpenText className="size-4 text-primary" />
          <p className="text-sm font-bold">Sample lesson capture</p>
        </div>
        <p className="text-xs text-muted-foreground">
          Read this aloud as the teacher while the microphone records.
        </p>
        <ol className="space-y-1.5 text-sm leading-relaxed">
          {CAPTURE_LINES.map((line) => (
            <li key={line}>“{line}”</li>
          ))}
        </ol>
      </Block>

      <button
        type="button"
        onClick={onEnd}
        className="sticky bottom-4 mt-auto flex h-16 w-full lg:static lg:col-start-1 lg:row-start-3 lg:mt-0 cursor-pointer items-center justify-center gap-2 rounded-full bg-primary text-base font-semibold text-primary-foreground shadow-xl shadow-sky-400/40 transition-transform active:scale-[0.98]"
      >
        <Square className="size-5 fill-current" /> End Lecture
      </button>
    </div>
  );
}
