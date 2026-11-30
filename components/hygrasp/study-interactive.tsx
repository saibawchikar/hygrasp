import { useState } from "react";
import { Check, ChevronLeft, ChevronRight, RotateCcw, X } from "lucide-react";
import { Button } from "@/components/ui/button.tsx";
import { STUDY_PACK } from "@/lib/lesson.ts";
import { cn } from "@/lib/utils.ts";

export function PracticeList() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <ol className="space-y-3">
      {STUDY_PACK.practice.map((item, i) => (
        <li key={item.q} className="rounded-2xl bg-muted/60 p-4">
          <p className="text-sm font-medium leading-relaxed">
            <span className="pr-2 font-display font-bold text-primary">Q{i + 1}.</span>
            {item.q}
          </p>
          {open === i ? (
            <p className="pt-3 text-sm text-accent-foreground">
              <span className="font-semibold">Answer: </span>
              {item.a}
            </p>
          ) : (
            <button
              type="button"
              onClick={() => setOpen(i)}
              className="cursor-pointer pt-2 text-sm font-semibold text-primary hover:underline"
            >
              Show answer
            </button>
          )}
        </li>
      ))}
    </ol>
  );
}

export function McqList() {
  const [picked, setPicked] = useState<Record<number, number>>({});
  const answered = Object.keys(picked).length;
  const score = STUDY_PACK.mcqs.filter((m, i) => picked[i] === m.correct).length;

  return (
    <div className="space-y-5">
      {STUDY_PACK.mcqs.map((mcq, qi) => {
        const choice = picked[qi];
        const revealed = choice !== undefined;
        return (
          <div key={mcq.q} className="space-y-2.5">
            <p className="text-sm font-medium leading-relaxed">
              <span className="pr-2 font-display font-bold text-primary">{qi + 1}.</span>
              {mcq.q}
            </p>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {mcq.options.map((opt, oi) => {
                const isCorrect = oi === mcq.correct;
                const isPicked = oi === choice;
                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={revealed}
                    onClick={() => setPicked((p) => ({ ...p, [qi]: oi }))}
                    className={cn(
                      "flex min-h-12 cursor-pointer items-center justify-between gap-2 rounded-xl border px-4 py-2.5 text-left text-sm transition-colors disabled:cursor-default",
                      !revealed && "border-border bg-card hover:border-primary/50 hover:bg-secondary/50",
                      revealed && isCorrect && "border-primary bg-secondary font-semibold text-secondary-foreground",
                      revealed && isPicked && !isCorrect && "border-destructive/40 bg-destructive/5 text-destructive",
                      revealed && !isPicked && !isCorrect && "border-border bg-card text-muted-foreground",
                    )}
                  >
                    {opt}
                    {revealed && isCorrect && <Check className="size-4 shrink-0" />}
                    {revealed && isPicked && !isCorrect && <X className="size-4 shrink-0" />}
                  </button>
                );
              })}
            </div>
            {revealed && <p className="text-xs text-muted-foreground">{mcq.why}</p>}
          </div>
        );
      })}
      {answered > 0 && (
        <div className="flex items-center justify-between rounded-2xl bg-secondary/60 px-4 py-3 text-sm">
          <span className="font-semibold">
            Score: {score} / {STUDY_PACK.mcqs.length}
          </span>
          <button
            type="button"
            className="flex cursor-pointer items-center gap-1 font-semibold text-primary"
            onClick={() => setPicked({})}
          >
            <RotateCcw className="size-3.5" /> Retry
          </button>
        </div>
      )}
    </div>
  );
}

export function Flashcards() {
  const cards = STUDY_PACK.flashcards;
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const card = cards[index];

  const go = (delta: number) => {
    setFlipped(false);
    setIndex((i) => (i + delta + cards.length) % cards.length);
  };

  return (
    <div className="space-y-3">
      <button
        type="button"
        onClick={() => setFlipped((f) => !f)}
        className="relative flex min-h-44 w-full cursor-pointer flex-col items-center justify-center rounded-[24px] bg-sky-100 p-6 text-center ring-1 ring-sky-200/60"
      >
        <span className="absolute left-4 top-3 text-xs font-semibold uppercase tracking-widest text-primary">
          {flipped ? "Answer" : "Question"}
        </span>
        <span
          className={cn(
            "block text-balance",
            flipped ? "text-base leading-relaxed" : "font-display text-2xl font-bold",
          )}
        >
          {flipped ? card.back : card.front}
        </span>
        <span className="absolute bottom-3 text-xs text-muted-foreground">Tap to flip</span>
      </button>
      <div className="flex items-center justify-between">
        <Button variant="secondary" size="icon-lg" onClick={() => go(-1)} aria-label="Previous card">
          <ChevronLeft />
        </Button>
        <span className="text-sm font-medium text-muted-foreground">
          {index + 1} / {cards.length}
        </span>
        <Button variant="secondary" size="icon-lg" onClick={() => go(1)} aria-label="Next card">
          <ChevronRight />
        </Button>
      </div>
    </div>
  );
}
