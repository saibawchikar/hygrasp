import { useState, type ReactNode } from "react";
import {
  Brain,
  Calculator,
  CircleHelp,
  Lightbulb,
  NotebookPen,
  Send,
  Sigma,
  Star,
  Target,
} from "lucide-react";
import { ILLUSTRATIONS } from "@/lib/assets.ts";
import { LESSON, STUDY_PACK } from "@/lib/lesson.ts";
import { cn } from "@/lib/utils.ts";
import { Block, IconChip, Tag } from "./app-shell.tsx";
import { Flashcards, McqList, PracticeList } from "./study-interactive.tsx";

type Tab = "learn" | "practice" | "quiz" | "cards";

const TABS: ReadonlyArray<{ value: Tab; label: string; icon: ReactNode }> = [
  { value: "learn", label: "Learn", icon: <NotebookPen className="size-4" /> },
  { value: "practice", label: "Practice", icon: <Calculator className="size-4" /> },
  { value: "quiz", label: "MCQs", icon: <CircleHelp className="size-4" /> },
  { value: "cards", label: "Cards", icon: <Brain className="size-4" /> },
];
function CardTitle({ icon, eyebrow, title }: { icon: ReactNode; eyebrow: string; title: string }) {
  return (
    <div className="flex items-center gap-3 pb-3">
      <IconChip>{icon}</IconChip>
      <div>
        <p className="text-[10px] font-bold uppercase tracking-[0.16em] opacity-70">{eyebrow}</p>
        <p className="font-display text-lg font-bold leading-tight">{title}</p>
      </div>
    </div>
  );
}

function LearnTab() {
  const p = STUDY_PACK;
  return (
    <div className="space-y-3 lg:grid lg:grid-cols-2 lg:gap-5 lg:space-y-0">
      <Block tone="sky" className="text-accent-foreground lg:col-span-2">
        <CardTitle icon={<Target />} eyebrow="Exam Focus" title="What matters most" />
        <p className="text-[15px] font-medium leading-relaxed">{p.examFocus}</p>
      </Block>

      <div className="grid grid-cols-2 gap-3">
        <Block tone="primary" className="flex flex-col justify-between gap-6">
          <div className="flex items-center gap-2 text-xs font-bold">
            <Star className="size-4 fill-current" /> Teacher Emphasized
          </div>
          <p className="font-display text-4xl font-extrabold">{p.emphasized}</p>
        </Block>
        <Block tone="white" className="flex flex-col justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-bold text-primary">
            <Sigma className="size-4" /> Formula
          </div>
          <div className="space-y-1.5">
            {p.formula.parts.map((part) => (
              <p key={part.symbol} className="flex items-baseline gap-2 text-sm">
                <span className="w-4 font-display text-lg font-bold text-primary">{part.symbol}</span>
                <span className="font-semibold">{part.name}</span>
              </p>
            ))}
          </div>
        </Block>
      </div>

      <Block tone="white">
        <CardTitle icon={<NotebookPen />} eyebrow="Quick Notes" title="Key ideas" />
        <ul className="space-y-2">
          {p.quickNotes.map((note, i) => (
            <li key={note} className="flex items-center gap-3 rounded-2xl bg-muted/70 p-3 text-sm font-medium">
              <span className="font-mono text-[11px] font-semibold text-primary">
                {String(i + 1).padStart(2, "0")}
              </span>
              {note}
            </li>
          ))}
        </ul>
      </Block>

      <Block tone="soft" className="text-accent-foreground">
        <CardTitle icon={<Lightbulb />} eyebrow="Worked Example" title="Find the current" />
        <div className="grid grid-cols-3 gap-2">
          {[
            { k: "V", v: "12V" },
            { k: "R", v: "4Ω" },
            { k: "I", v: "3A", highlight: true },
          ].map((item) => (
            <div
              key={item.k}
              className={cn(
                "rounded-2xl p-3 text-center",
                item.highlight ? "bg-primary text-primary-foreground" : "bg-card",
              )}
            >
              <p className="text-xs font-bold opacity-70">{item.k}</p>
              <p className="font-display text-2xl font-extrabold">{item.v}</p>
            </div>
          ))}
        </div>
        <p className="pt-3 text-center font-mono text-xs">{p.example.working} = 3 A</p>
      </Block>
    </div>
  );
}

export default function StudyPackScreen({ onShare }: { onShare: () => void }) {
  const [tab, setTab] = useState<Tab>("learn");
  const p = STUDY_PACK;

  return (
    <div className="flex flex-1 flex-col gap-3">
      {/* Hero */}
      <Block tone="sky" className="relative overflow-hidden lg:p-8">
        <div className="absolute -right-12 -top-12 size-48 rounded-full bg-sky-100/70 lg:size-80" />
        <img
          src={ILLUSTRATIONS.pack}
          alt=""
          width={180}
          height={180}
          className="absolute -right-4 top-6 size-40 object-contain lg:right-10 lg:top-4 lg:size-56"
        />
        <div className="relative max-w-[60%] space-y-3">
          <Tag>Study Pack Ready</Tag>
          <h1 className="font-display text-[40px] font-extrabold leading-[0.95] tracking-tight text-accent-foreground lg:text-7xl">
            {LESSON.title}
          </h1>
          <p className="text-xs font-medium text-accent-foreground/80">
            {LESSON.subject} · Created from today's classroom lesson
          </p>
        </div>
        <div className="relative flex gap-2 pt-4">
          <span className="rounded-full bg-accent-foreground px-3 py-2 text-xs font-bold text-primary-foreground">
            {p.quickNotes.length} notes
          </span>
          <span className="rounded-full bg-card px-3 py-2 text-xs font-bold">
            {p.practice.length + p.mcqs.length} questions
          </span>
          <button
            type="button"
            onClick={onShare}
            aria-label={`Share with Class ${LESSON.className}`}
            className="ml-auto flex size-9 cursor-pointer items-center justify-center rounded-full bg-primary text-primary-foreground shadow-md"
          >
            <Send className="size-4" />
          </button>
        </div>
      </Block>

      {/* Tabs */}
      <div className="hygrasp-study-tabs grid grid-cols-4 gap-1 rounded-full bg-card p-1 ring-1 ring-border lg:max-w-xl">
        {TABS.map((t) => (
          <button
            key={t.value}
            type="button"
            onClick={() => setTab(t.value)}
            className={cn(
              "hygrasp-study-tab flex h-11 cursor-pointer items-center justify-center gap-1.5 rounded-full text-[13px] font-semibold transition-colors",
              tab === t.value
                ? "bg-accent-foreground text-primary-foreground"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {t.icon}
            {t.label}
          </button>
        ))}
      </div>

      <div key={tab}>
        {tab === "learn" && <LearnTab />}
        {tab === "practice" && (
          <Block tone="white">
            <CardTitle icon={<Calculator />} eyebrow="Practice Questions" title="Try it yourself" />
            <PracticeList />
          </Block>
        )}
        {tab === "quiz" && (
          <Block tone="white">
            <CardTitle icon={<CircleHelp />} eyebrow="MCQs" title="Quick check" />
            <McqList />
          </Block>
        )}
        {tab === "cards" && (
          <Block tone="white">
            <CardTitle icon={<Brain />} eyebrow="Flashcards" title="Tap to flip" />
            <Flashcards />
          </Block>
        )}
      </div>

      <button
        type="button"
        onClick={onShare}
        className="mt-auto flex h-16 w-full cursor-pointer items-center justify-between rounded-full bg-primary pl-6 pr-2 text-base font-semibold text-primary-foreground shadow-xl shadow-sky-400/40 transition-transform active:scale-[0.98] lg:ml-auto lg:mt-2 lg:w-96"
      >
        Share with Class {LESSON.className}
        <span className="flex size-12 items-center justify-center rounded-full bg-card text-primary">
          <Send className="size-5" />
        </span>
      </button>
    </div>
  );
}
