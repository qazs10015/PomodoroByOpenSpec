"use client";

import { useState, useRef, useCallback, useEffect } from "react";

export type TimerStatus = "idle" | "running" | "paused" | "finished";

interface UseTimerReturn {
  remainingSeconds: number;
  status: TimerStatus;
  durationMinutes: number;
  durationSeconds: number;
  setDuration: (minutes: number, seconds: number) => boolean; // returns false if invalid
  start: () => void;
  pause: () => void;
  resume: () => void;
  reset: () => void;
}

const DEFAULT_MINUTES = 25;
const DEFAULT_SECONDS = 0;

export function useTimer(onFinish?: () => void): UseTimerReturn {
  const [durationMinutes, setDurationMinutesState] = useState(DEFAULT_MINUTES);
  const [durationSeconds, setDurationSecondsState] = useState(DEFAULT_SECONDS);
  const [remainingSeconds, setRemainingSeconds] = useState(DEFAULT_MINUTES * 60);
  const [status, setStatus] = useState<TimerStatus>("idle");

  // Refs for accurate timestamp-based countdown
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const endTimeRef = useRef<number | null>(null);
  const onFinishRef = useRef(onFinish);

  useEffect(() => {
    onFinishRef.current = onFinish;
  }, [onFinish]);

  const clearTimer = useCallback(() => {
    if (intervalRef.current !== null) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const tick = useCallback(() => {
    if (endTimeRef.current === null) return;
    const left = Math.max(0, Math.round((endTimeRef.current - Date.now()) / 1000));
    setRemainingSeconds(left);
    if (left === 0) {
      clearTimer();
      setStatus("finished");
      onFinishRef.current?.();
    }
  }, [clearTimer]);

  const start = useCallback(() => {
    if (status !== "idle") return;
    endTimeRef.current = Date.now() + remainingSeconds * 1000;
    setStatus("running");
    intervalRef.current = setInterval(tick, 500);
  }, [status, remainingSeconds, tick]);

  const pause = useCallback(() => {
    if (status !== "running") return;
    clearTimer();
    setStatus("paused");
  }, [status, clearTimer]);

  const resume = useCallback(() => {
    if (status !== "paused") return;
    endTimeRef.current = Date.now() + remainingSeconds * 1000;
    setStatus("running");
    intervalRef.current = setInterval(tick, 500);
  }, [status, remainingSeconds, tick]);

  const reset = useCallback(() => {
    clearTimer();
    endTimeRef.current = null;
    setRemainingSeconds(durationMinutes * 60 + durationSeconds);
    setStatus("idle");
  }, [clearTimer, durationMinutes, durationSeconds]);

  const setDuration = useCallback(
    (minutes: number, seconds: number): boolean => {
      if (
        !Number.isInteger(minutes) || minutes < 0 || minutes > 99 ||
        !Number.isInteger(seconds) || seconds < 0 || seconds > 59
      ) return false;
      const total = minutes * 60 + seconds;
      if (total < 1) return false;
      setDurationMinutesState(minutes);
      setDurationSecondsState(seconds);
      setRemainingSeconds(total);
      return true;
    },
    []
  );

  // Cleanup on unmount
  useEffect(() => {
    return () => clearTimer();
  }, [clearTimer]);

  return {
    remainingSeconds,
    status,
    durationMinutes,
    durationSeconds,
    setDuration,
    start,
    pause,
    resume,
    reset,
  };
}
