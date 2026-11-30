import { useEffect, useRef, type RefObject } from "react";

const BARS = 22;

/** Live bars from the microphone analyser; gently idles when no mic is attached. */
export default function VoiceMeter({
  analyserRef,
  active,
}: {
  analyserRef: RefObject<AnalyserNode | null>;
  active: boolean;
}) {
  const barsRef = useRef<Array<HTMLSpanElement | null>>([]);

  useEffect(() => {
    if (!active) return;
    let frame = 0;
    const data = new Uint8Array(32);
    const tick = (t: number) => {
      const analyser = analyserRef.current;
      if (analyser) analyser.getByteFrequencyData(data);
      barsRef.current.forEach((bar, i) => {
        if (!bar) return;
        const idle = 0.12 + 0.08 * Math.sin(t / 380 + i * 0.6);
        const level = analyser ? data[(i % 16) + 1] / 255 : 0;
        const h = Math.max(idle, Math.min(1, level * 1.4));
        bar.style.transform = `scaleY(${h})`;
      });
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, analyserRef]);

  return (
    <div className="flex h-16 w-full min-w-0 items-center justify-center gap-[3px]" aria-hidden>
      {Array.from({ length: BARS }).map((_, i) => (
        <span
          key={i}
          ref={(el) => {
            barsRef.current[i] = el;
          }}
          className="h-full max-w-1.5 min-w-0.5 flex-1 origin-center scale-y-[0.15] rounded-full bg-gradient-to-t from-sky-300 to-primary transition-transform duration-100"
        />
      ))}
    </div>
  );
}
