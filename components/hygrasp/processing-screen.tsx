import { useEffect, useState } from "react";
import { Check } from "lucide-react";
import { Spinner } from "@/components/ui/spinner.tsx";
import { ILLUSTRATIONS } from "@/lib/assets.ts";
import { LESSON, formatElapsed } from "@/lib/lesson.ts";
import { cn } from "@/lib/utils.ts";
import { Block, Tag } from "./app-shell.tsx";

const STEPS = [
  "Lecture captured",
  "Understanding the lesson",
  "Finding important concepts",
  "Building Study Pack",
] as const;

const STEP_MS = 1100;

export default function ProcessingScreen({
  durationMs,
  onDone,
}: {
  durationMs: number;
  onDone: () => void;
}) {
  const [done, setDone] = useState(1);

  useEffect(() => {
    if (done > STEPS.length) {
      const t = window.setTimeout(onDone, 500);
      return () => window.clearTimeout(t);
    }
    const t = window.setTimeout(() => setDone((d) => d + 1), STEP_MS);
    return () => window.clearTimeout(t);
  }, [done, onDone]);

  const percent = Math.round((Math.min(done, STEPS.length) / STEPS.length) * 100);

  return (
    <div className="flex flex-1 flex-col gap-3 lg:grid lg:grid-cols-2 lg:content-start lg:gap-5">
      <Block tone="soft" className="relative overflow-hidden text-center lg:row-span-2 lg:flex lg:flex-col lg:justify-center lg:py-12">
        <div className="absolute left-1/2 top-10 size-52 -translate-x-1/2 rounded-full bg-sky-200/60" />
        <div className="relative">
          <Tag>
            {LESSON.title} · {formatElapsed(durationMs)}
          </Tag>
          <img
            src={ILLUSTRATIONS.pack}
            alt=""
            width={220}
            height={220}
            className="mx-auto size-48 object-contain"
          />
          <h1 className="font-display text-4xl font-extrabold tracking-tight text-accent-foreground">
            Lecture captured.
          </h1>
          <p className="mx-auto max-w-xs pt-1 text-sm font-medium text-accent-foreground/80 text-balance">
            Turning today's lesson into something you can actually study.
          </p>
        </div>
      </Block>

      <div className="grid grid-cols-[auto_1fr] gap-3">
        <Block tone="primary" className="flex w-28 flex-col justify-between">
          <p className="text-xs font-semibold opacity-80">Progress</p>
          <p className="font-display text-4xl font-extrabold tabular-nums">{percent}%</p>
        </Block>
        <Block tone="white" className="flex flex-col justify-center gap-2">
          <p className="text-xs font-semibold text-muted-foreground">Building for</p>
          <p className="font-display text-lg font-bold leading-tight">
            Class {LESSON.className} · {LESSON.students} students
          </p>
          <div className="h-2 overflow-hidden rounded-full bg-muted">
            <div className="h-full rounded-full bg-primary" style={{ width: `${percent}%` }} />
          </div>
        </Block>
      </div>

      <Block tone="white" className="space-y-2 p-3">
        {STEPS.map((step, i) => {
          const isDone = i < done;
          const isActive = i === done;
          return (
            <div
              key={step}
              className={cn(
                "flex items-center gap-3 rounded-2xl p-3 transition-colors",
                isDone ? "bg-sky-100" : "bg-muted/60",
              )}
            >
              <span
                className={cn(
                  "flex size-8 items-center justify-center rounded-full",
                  isDone ? "bg-primary text-primary-foreground" : "bg-card text-muted-foreground",
                )}
              >
                {isDone ? (
                  <Check className="size-4" />
                ) : isActive ? (
                  <Spinner className="size-4 text-primary" />
                ) : (
                  <span className="font-mono text-[11px]">{i + 1}</span>
                )}
              </span>
              <span className={cn("text-sm font-semibold", !isDone && "text-muted-foreground")}>
                {step}
              </span>
            </div>
          );
        })}
      </Block>
    </div>
  );
}
