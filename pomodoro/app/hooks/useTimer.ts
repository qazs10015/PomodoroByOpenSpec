"use client";

import { useState, useRef, useCallback, useEffect } from "react";

export type TimerStatus = "idle" | "running" | "paused" | "finished";

interface UseTimerReturn {
  remainingSeconds: number;
  status: TimerStatus;
  durationMinutes: number;
  setDurationMinutes: (minutes: number) => boolean; // returns false if invalid
  start: () => void;
  pause: () => void;
  resume: () => void;
  reset: () => void;
}

export function useTimer(onFinish?: () => void): UseTimerReturn {
  const [durationMinutes, setDurationMinutesState] = useState(25);
  const [remainingSeconds, setRemainingSeconds] = useState(25 * 60);
  const [status, setStatus] = useState<TimerStatus>("idle");

  // Refs for accurate timestamp-based countdown
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const endTimeRef = useRef<number | null>(null); // absolute timestamp when timer ends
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
    // remainingSeconds is already accurate from last tick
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
    setRemainingSeconds(durationMinutes * 60);
    setStatus("idle");
  }, [clearTimer, durationMinutes]);

  const setDurationMinutes = useCallback(
    (minutes: number): boolean => {
      if (!Number.isInteger(minutes) || minutes < 1 || minutes > 99) return false;
      setDurationMinutesState(minutes);
      setRemainingSeconds(minutes * 60);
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
    setDurationMinutes,
    start,
    pause,
    resume,
    reset,
  };
}
