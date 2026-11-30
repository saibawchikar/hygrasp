import { useEffect, useState } from "react";
import { BadgeCheck, BookOpen, Lock, RotateCcw, Users } from "lucide-react";
import { ILLUSTRATIONS, STUDENT_AVATARS } from "@/lib/assets.ts";
import { LESSON } from "@/lib/lesson.ts";
import { cn } from "@/lib/utils.ts";
import { AvatarStack, Block, IconChip, Tag } from "./app-shell.tsx";

export default function ShareScreen({
  onViewPack,
  onRestart,
}: {
  onViewPack: () => void;
  onRestart: () => void;
}) {
  const [delivered, setDelivered] = useState(0);
  const complete = delivered >= LESSON.students;

  // Count up from a fixed start time so throttled timers can't stall it.
  useEffect(() => {
    const startedAt = Date.now();
    const id = window.setInterval(() => {
      const n = Math.min(LESSON.students, Math.floor((Date.now() - startedAt) / 40));
      setDelivered(n);
      if (n >= LESSON.students) window.clearInterval(id);
    }, 40);
    return () => window.clearInterval(id);
  }, []);

  const percent = Math.round((delivered / LESSON.students) * 100);

  return (
    <div className="flex flex-1 flex-col gap-3 lg:grid lg:grid-cols-2 lg:content-start lg:gap-5">
      <Block tone="sky" className="relative overflow-hidden lg:p-8">
        <div className="absolute -left-10 -top-10 size-40 rounded-full bg-sky-100/70" />
        <img
          src={ILLUSTRATIONS.share}
          alt=""
          width={180}
          height={180}
          className="absolute -right-3 top-3 size-36 object-contain"
        />
        <div className="relative space-y-3">
          <Tag>Class {LESSON.className}</Tag>
          <h1 className="max-w-[60%] font-display text-[40px] font-extrabold leading-[0.95] tracking-tight text-accent-foreground">
            Study Pack
          </h1>
          <p className="text-xs font-medium text-accent-foreground/80">
            {LESSON.subject} · {LESSON.title}
          </p>
        </div>
        <div className="relative mt-4 flex items-center justify-between rounded-[22px] bg-card p-3">
          <AvatarStack extra={LESSON.students - STUDENT_AVATARS.length} />
          <p className="text-right text-xs font-semibold text-muted-foreground">
            {complete ? "Delivered" : "Delivering…"}
          </p>
        </div>
      </Block>

      {/* Leaderboard-style delivery card */}
      <Block tone="primary" className="space-y-4">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-xs font-semibold opacity-80">Shared with</p>
            <p className="font-display text-5xl font-extrabold tabular-nums leading-none">
              {delivered}
              <span className="text-2xl opacity-70"> / {LESSON.students}</span>
            </p>
          </div>
          <span className="rounded-full bg-card px-3 py-1.5 text-sm font-bold text-primary">{percent}%</span>
        </div>
        <div className="grid grid-cols-10 gap-1.5">
          {Array.from({ length: LESSON.students }).map((_, i) => (
            <span
              key={i}
              className={`aspect-square rounded-md bg-card transition-opacity ${i < delivered ? "opacity-100" : "opacity-25"}`}
            />
          ))}
        </div>
        <p className="text-sm font-semibold">
          {complete
            ? `Shared with ${LESSON.students} students`
            : `Delivering to ${LESSON.students} students…`}
        </p>
      </Block>

      <div className="grid grid-cols-2 gap-3">
        {[
          { icon: <BadgeCheck />, label: "Teacher-approved" },
          { icon: <Lock />, label: "Original lecture remains private" },
        ].map((item) => (
          <Block key={item.label} tone="white" className="flex flex-col gap-3 p-4">
            <IconChip className="bg-sky-100">{item.icon}</IconChip>
            <p className="text-sm font-bold leading-snug">{item.label}</p>
          </Block>
        ))}
      </div>

      <Block tone="cream" className="flex items-center gap-3">
        <IconChip>
          <Users />
        </IconChip>
        <p className="text-sm font-semibold leading-snug">
          Your class receives the learning material — not the recording.
        </p>
      </Block>

      <p className="px-6 py-1 text-center font-serif text-base italic text-muted-foreground text-balance lg:col-span-2">
        A teacher teaches once. Hygrasp makes sure the whole class remembers.
      </p>

      <div className="mt-auto grid grid-cols-2 gap-3 lg:col-span-2 lg:mx-auto lg:w-full lg:max-w-xl">
        <button
          type="button"
          onClick={onViewPack}
          className="flex h-14 cursor-pointer items-center justify-center gap-2 rounded-full bg-card text-sm font-semibold ring-1 ring-border hover:bg-muted"
        >
          <BookOpen className="size-4" /> View Pack
        </button>
        <button
          type="button"
          onClick={onRestart}
          className={cn(
            "flex h-14 cursor-pointer items-center justify-center gap-2 rounded-full bg-primary text-sm font-semibold text-primary-foreground shadow-lg shadow-sky-400/40",
          )}
        >
          <RotateCcw className="size-4" /> Restart demo
        </button>
      </div>
    </div>
  );
}
