import { ArrowLeft, Lock, Mic, MicOff, Play, ShieldCheck, Timer } from "lucide-react";
import { Button } from "@/components/ui/button.tsx";
import { Spinner } from "@/components/ui/spinner.tsx";
import type { RecorderStatus } from "@/hooks/use-recorder.ts";
import { ILLUSTRATIONS } from "@/lib/assets.ts";
import { LESSON } from "@/lib/lesson.ts";
import { Block, IconChip, Tag } from "./app-shell.tsx";

export default function SetupScreen({
  status,
  onRecord,
  onRecordWithoutMic,
  onBack,
}: {
  status: RecorderStatus;
  onRecord: () => void;
  onRecordWithoutMic: () => void;
  onBack: () => void;
}) {
  const blocked = status === "denied" || status === "unsupported";

  return (
    <div className="flex flex-1 flex-col gap-3 lg:grid lg:grid-cols-[1.2fr_1fr] lg:content-start lg:gap-5">
      <div className="flex items-center justify-between px-1 lg:col-span-2">
        <button
          type="button"
          onClick={onBack}
          aria-label="Back to dashboard"
          className="flex size-11 cursor-pointer items-center justify-center rounded-full bg-card ring-1 ring-border hover:bg-muted"
        >
          <ArrowLeft className="size-5" />
        </button>
        <p className="font-display text-base font-bold">Lecture setup</p>
        <span className="size-11" />
      </div>

      <Block tone="soft" className="relative overflow-hidden text-center lg:row-span-4 lg:flex lg:flex-col lg:justify-center lg:py-12">
        <div className="absolute left-1/2 top-24 size-56 -translate-x-1/2 rounded-full bg-sky-200/60" />
        <div className="relative">
          <Tag>
            {LESSON.subject} · Class {LESSON.className}
          </Tag>
          <h1 className="pt-3 font-display text-5xl font-extrabold tracking-tight text-accent-foreground lg:text-7xl">
            {LESSON.title}
          </h1>
          <img
            src={ILLUSTRATIONS.mic}
            alt=""
            width={520}
            height={256}
            className="mx-auto w-64 object-contain py-4 drop-shadow-[0_16px_20px_oklch(0.5_0.1_232/0.25)] lg:w-96"
          />
          <p className="mx-auto max-w-xs text-sm font-medium leading-relaxed text-accent-foreground/80">
            Your teacher's voice will be privately captured and used to create the class Study Pack.
          </p>
        </div>
      </Block>

      <div className="grid grid-cols-2 gap-3">
        <Block tone="white" className="space-y-2 p-4">
          <IconChip className="bg-sky-100">
            <Timer />
          </IconChip>
          <p className="text-sm font-bold">Real timer</p>
          <p className="text-xs text-muted-foreground">Tracks the full lecture</p>
        </Block>
        <Block tone="white" className="space-y-2 p-4">
          <IconChip className="bg-sky-100">
            <ShieldCheck />
          </IconChip>
          <p className="text-sm font-bold">On-device</p>
          <p className="text-xs text-muted-foreground">Audio never uploaded</p>
        </Block>
      </div>

      <Block tone="cream" className="flex gap-3">
        <IconChip>
          <Lock />
        </IconChip>
        <div className="space-y-0.5">
          <p className="text-sm font-bold">Private classroom capture</p>
          <p className="text-xs leading-relaxed text-muted-foreground">
            The original lecture remains private. Only the approved learning material is shared.
          </p>
        </div>
      </Block>

      {blocked && (
        <Block tone="white" className="space-y-3 ring-destructive/25">
          <div className="flex items-center gap-3">
            <IconChip className="bg-destructive/10 text-destructive">
              <MicOff />
            </IconChip>
            <p className="text-sm font-bold">
              {status === "denied" ? "Microphone access was blocked" : "No microphone available"}
            </p>
          </div>
          <p className="text-xs leading-relaxed text-muted-foreground">
            {status === "denied"
              ? "Allow microphone access from the lock icon in your browser's address bar, then try again — or continue the demo without it."
              : "This device or browser can't record audio. You can still continue the demo."}
          </p>
          <Button variant="secondary" size="lg" className="w-full rounded-full" onClick={onRecordWithoutMic}>
            <Play /> Continue without microphone
          </Button>
        </Block>
      )}

      <div className="mt-auto pt-2 lg:mt-0 lg:pt-0">
        <Button
          size="lg"
          className="h-16 w-full rounded-full text-base shadow-lg shadow-sky-400/40"
          onClick={onRecord}
          disabled={status === "requesting"}
        >
          {status === "requesting" ? (
            <>
              <Spinner /> Waiting for microphone…
            </>
          ) : (
            <>
              <Mic /> {blocked ? "Try microphone again" : "Start Recording"}
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
