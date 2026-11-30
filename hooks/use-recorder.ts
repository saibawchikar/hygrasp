import { useCallback, useEffect, useRef, useState } from "react";

export type RecorderStatus =
  | "idle"
  | "requesting"
  | "recording"
  | "denied"
  | "unsupported"
  | "stopped";

/**
 * Real microphone capture with MediaRecorder. Audio chunks stay in memory only:
 * nothing is uploaded, played back, or downloadable.
 */
export function useRecorder() {
  const [status, setStatus] = useState<RecorderStatus>("idle");
  const [elapsedMs, setElapsedMs] = useState(0);
  const [micLive, setMicLive] = useState(false);

  const streamRef = useRef<MediaStream | null>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const startedAtRef = useRef(0);
  const timerRef = useRef<number | null>(null);

  const stopTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const startTimer = useCallback(() => {
    startedAtRef.current = Date.now();
    setElapsedMs(0);
    stopTimer();
    timerRef.current = window.setInterval(() => {
      setElapsedMs(Date.now() - startedAtRef.current);
    }, 100);
  }, [stopTimer]);

  const releaseMic = useCallback(() => {
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    void audioCtxRef.current?.close().catch(() => undefined);
    audioCtxRef.current = null;
    analyserRef.current = null;
    setMicLive(false);
  }, []);

  const start = useCallback(async () => {
    if (
      typeof navigator === "undefined" ||
      !navigator.mediaDevices?.getUserMedia ||
      typeof MediaRecorder === "undefined"
    ) {
      setStatus("unsupported");
      return;
    }
    setStatus("requesting");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      chunksRef.current = [];

      const recorder = new MediaRecorder(stream);
      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) chunksRef.current.push(event.data);
      };
      recorder.start(1000);
      recorderRef.current = recorder;

      // Analyser drives the live voice meter only.
      const ctx = new AudioContext();
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 64;
      ctx.createMediaStreamSource(stream).connect(analyser);
      audioCtxRef.current = ctx;
      analyserRef.current = analyser;

      setMicLive(true);
      setStatus("recording");
      startTimer();
    } catch (error) {
      releaseMic();
      const name = error instanceof DOMException ? error.name : "";
      setStatus(name === "NotFoundError" ? "unsupported" : "denied");
    }
  }, [releaseMic, startTimer]);

  /** Fallback so the demo still runs when the microphone is unavailable. */
  const startWithoutMic = useCallback(() => {
    releaseMic();
    setStatus("recording");
    startTimer();
  }, [releaseMic, startTimer]);

  const stop = useCallback(() => {
    const recorder = recorderRef.current;
    if (recorder && recorder.state !== "inactive") recorder.stop();
    recorderRef.current = null;
    releaseMic();
    stopTimer();
    setElapsedMs(Date.now() - startedAtRef.current);
    setStatus("stopped");
  }, [releaseMic, stopTimer]);

  const reset = useCallback(() => {
    const recorder = recorderRef.current;
    if (recorder && recorder.state !== "inactive") recorder.stop();
    recorderRef.current = null;
    releaseMic();
    stopTimer();
    chunksRef.current = [];
    setElapsedMs(0);
    setStatus("idle");
  }, [releaseMic, stopTimer]);

  useEffect(
    () => () => {
      const recorder = recorderRef.current;
      if (recorder && recorder.state !== "inactive") recorder.stop();
      streamRef.current?.getTracks().forEach((track) => track.stop());
      void audioCtxRef.current?.close().catch(() => undefined);
      stopTimer();
    },
    [stopTimer],
  );

  return {
    status,
    elapsedMs,
    micLive,
    analyserRef,
    start,
    startWithoutMic,
    stop,
    reset,
  };
}
