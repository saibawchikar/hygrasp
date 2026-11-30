import { ArrowRight, ArrowUpRight, BookOpen, Clock, Lock, Mic, Users } from "lucide-react";
import { ILLUSTRATIONS } from "@/lib/assets.ts";
import { LESSON } from "@/lib/lesson.ts";
import { AvatarStack, Block, IconChip, Stat, Tag } from "./app-shell.tsx";

const FLOW = [
  { n: "01", label: "One classroom voice", icon: Mic },
  { n: "02", label: "One captured lesson", icon: BookOpen },
  { n: "03", label: "One shared Study Pack", icon: Users },
] as const;

export default function DashboardScreen({ onStart }: { onStart: () => void }) {
  return (
    <div className="hygrasp-dashboard flex flex-1 flex-col gap-3 lg:grid lg:grid-cols-[1.35fr_1fr] lg:content-start lg:gap-5">
      <div className="flex items-center justify-between px-1 pb-1 lg:col-span-2">
        <div>
          <p className="font-display text-2xl font-bold tracking-tight lg:text-4xl">Hi, Recorder</p>
          <p className="text-sm font-medium text-muted-foreground">
            Class {LESSON.className} · {LESSON.subject}
          </p>
        </div>
        <span className="flex size-11 items-center justify-center rounded-full bg-sky-200 font-display text-sm font-bold text-accent-foreground ring-4 ring-card">
          CR
        </span>
      </div>

      {/* Hero lecture card */}
      <Block tone="sky" className="hygrasp-hero relative flex flex-col overflow-hidden p-0 lg:row-span-3">
        <div className="absolute -right-10 -top-10 size-44 rounded-full bg-sky-100/70 lg:size-80" />
        <div className="hygrasp-hero-content relative p-5 pb-4 lg:flex-1 lg:p-8">
          <div className="flex items-center justify-between">
            <Tag>
              <span className="size-1.5 rounded-full bg-primary" /> Today's Lecture
            </Tag>
            <Tag>
              <Clock className="size-3" /> Period 2
            </Tag>
          </div>
          <div className="flex items-end justify-between gap-2 pt-4">
            <h1 className="font-display text-[44px] font-extrabold leading-[0.95] tracking-tight text-accent-foreground lg:text-[88px]">
              Ohm's
              <br />
              Law
            </h1>
            <img
              src={ILLUSTRATIONS.mic}
              alt=""
              width={520}
              height={256}
              className="hygrasp-mic-art -mr-2 w-44 object-contain drop-shadow-[0_12px_16px_oklch(0.5_0.1_232/0.25)] lg:w-80"
            />
          </div>
          <p className="pt-2 text-sm font-medium text-accent-foreground/80 lg:pt-6 lg:text-base">
            <span className="font-bold">{LESSON.role}</span> · Ready to capture today's lesson
          </p>
        </div>
        <div className="hygrasp-hero-cta relative mx-2 mb-2 flex items-center justify-between rounded-[22px] bg-card p-2 pl-4">
          <AvatarStack extra={LESSON.students - 4} />
          <button
            type="button"
            onClick={onStart}
            className="hygrasp-start-button flex h-14 shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full bg-primary px-5 font-semibold text-primary-foreground shadow-lg shadow-sky-400/40 transition-transform active:scale-[0.97]"
          >
            <Mic className="size-5" /> Start Lecture
          </button>
        </div>
      </Block>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        <Stat icon={<Users />} value={LESSON.students} label="Students" />
        <Stat icon={<BookOpen />} value="1" label="Lecture today" />
        <Stat icon={<Lock />} value="0" label="Audio shared" />
      </div>

      {/* Privacy */}
      <Block tone="cream" className="flex items-center gap-3">
        <IconChip>
          <Lock />
        </IconChip>
        <p className="text-sm font-medium leading-snug">
          Teacher audio stays private. Only the approved Study Pack is shared with your class.
        </p>
      </Block>

      {/* How it works */}
      <Block tone="white" className="space-y-3">
        <div className="flex items-center justify-between">
          <p className="font-display text-lg font-bold">How Hygrasp works</p>
          <ArrowUpRight className="size-5 text-muted-foreground" />
        </div>
        <div className="space-y-2">
          {FLOW.map(({ n, label, icon: Icon }, i) => (
            <div key={n} className="flex items-center gap-3 rounded-2xl bg-muted/70 p-2.5">
              <IconChip className={i === 2 ? "bg-primary text-primary-foreground" : undefined}>
                <Icon />
              </IconChip>
              <p className="flex-1 text-sm font-semibold">{label}</p>
              <span className="font-mono text-xs text-muted-foreground">{n}</span>
              {i < FLOW.length - 1 && <ArrowRight className="size-4 rotate-90 text-primary" />}
            </div>
          ))}
        </div>
      </Block>

      <p className="px-6 pt-2 text-center font-serif text-base italic text-muted-foreground text-balance lg:hidden">
        A teacher teaches once. Hygrasp makes sure the whole class remembers.
      </p>
    </div>
  );
}
