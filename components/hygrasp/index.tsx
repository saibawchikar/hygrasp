import { useCallback, useEffect, useState } from "react";
import { Bell, RotateCcw } from "lucide-react";
import { useRecorder } from "@/hooks/use-recorder.ts";
import { LESSON } from "@/lib/lesson.ts";
import AppShell, { AvatarStack, TopBar } from "./app-shell.tsx";
import BottomNav, { SideNav, type NavKey } from "./bottom-nav.tsx";
import DashboardScreen from "./dashboard-screen.tsx";
import ProcessingScreen from "./processing-screen.tsx";
import RecordingScreen from "./recording-screen.tsx";
import SetupScreen from "./setup-screen.tsx";
import ShareScreen from "./share-screen.tsx";
import StudyPackScreen from "./study-pack-screen.tsx";

type Step = "dashboard" | "setup" | "recording" | "processing" | "pack" | "share";

const NAV_FOR_STEP: Partial<Record<Step, NavKey>> = {
  dashboard: "home",
  pack: "pack",
  share: "share",
};

export default function HygraspApp() {
  const [step, setStep] = useState<Step>("dashboard");
  const [lessonMs, setLessonMs] = useState(0);
  const [packReady, setPackReady] = useState(false);
  const recorder = useRecorder();

  const go = (next: Step) => {
    setStep(next);
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  const restart = () => {
    recorder.reset();
    setLessonMs(0);
    setPackReady(false);
    go("dashboard");
  };

  const newLecture = () => {
    recorder.reset();
    go("setup");
  };

  const endLecture = () => {
    setLessonMs(recorder.elapsedMs);
    recorder.stop();
    go("processing");
  };

  const finishProcessing = useCallback(() => {
    setPackReady(true);
    setStep("pack");
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  const screen: Step = step === "setup" && recorder.status === "recording" ? "recording" : step;

  useEffect(() => {
    if (screen === "recording") window.scrollTo({ top: 0, behavior: "instant" });
  }, [screen]);

  const navKey = NAV_FOR_STEP[screen];
  const locked = screen === "recording" || screen === "processing";

  const onNav = (key: NavKey) => {
    if (key === "home") go("dashboard");
    if (key === "record") newLecture();
    if (key === "pack") go("pack");
    if (key === "share") go("share");
  };

  const enabled: Record<NavKey, boolean> = locked
    ? { home: false, record: false, pack: false, share: false }
    : { home: true, record: true, pack: packReady, share: packReady };

  return (
    <AppShell
      sidebar={
        <SideNav
          active={navKey}
          enabled={enabled}
          onSelect={onNav}
          onLogoClick={locked ? undefined : restart}
          footer={
            <>
              <div className="rounded-[24px] bg-sky-100 p-4">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-accent-foreground/70">
                  Your class
                </p>
                <p className="pt-1 font-display text-xl font-bold text-accent-foreground">
                  {LESSON.className} · {LESSON.subject}
                </p>
                <p className="text-xs font-medium text-accent-foreground/80">
                  {LESSON.students} students · {LESSON.role}
                </p>
                <div className="pt-3">
                  <AvatarStack extra={LESSON.students - 4} />
                </div>
              </div>
              <p className="font-serif text-sm italic leading-snug text-muted-foreground">
                A teacher teaches once. Hygrasp makes sure the whole class remembers.
              </p>
            </>
          }
        />
      }
      nav={
        navKey ? <BottomNav active={navKey} enabled={enabled} onSelect={onNav} /> : undefined
      }
    >
      <TopBar
        onLogoClick={locked ? undefined : restart}
        right={
          locked ? null : screen === "dashboard" ? (
            <span className="relative flex size-11 items-center justify-center rounded-full bg-card ring-1 ring-border">
              <Bell className="size-5" />
              <span className="absolute right-3 top-3 size-2 rounded-full bg-primary ring-2 ring-card" />
            </span>
          ) : (
            <button
              type="button"
              onClick={restart}
              className="inline-flex h-11 items-center gap-1.5 rounded-full bg-card px-4 text-xs font-semibold ring-1 ring-border hover:bg-muted"
            >
              <RotateCcw className="size-3.5" /> Restart
            </button>
          )
        }
      />
      <div className="flex flex-1 flex-col">
        {screen === "dashboard" && <DashboardScreen onStart={newLecture} />}
        {screen === "setup" && (
          <SetupScreen
            status={recorder.status}
            onRecord={recorder.start}
            onRecordWithoutMic={recorder.startWithoutMic}
            onBack={() => go("dashboard")}
          />
        )}
        {screen === "recording" && (
          <RecordingScreen
            elapsedMs={recorder.elapsedMs}
            micLive={recorder.micLive}
            analyserRef={recorder.analyserRef}
            onEnd={endLecture}
          />
        )}
        {screen === "processing" && (
          <ProcessingScreen durationMs={lessonMs} onDone={finishProcessing} />
        )}
        {screen === "pack" && <StudyPackScreen onShare={() => go("share")} />}
        {screen === "share" && (
          <ShareScreen onViewPack={() => go("pack")} onRestart={restart} />
        )}
      </div>
    </AppShell>
  );
}
