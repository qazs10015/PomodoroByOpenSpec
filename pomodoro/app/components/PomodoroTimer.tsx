"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { useTimer } from "../hooks/useTimer";
import { useNotification } from "../hooks/useNotification";

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60).toString().padStart(2, "0");
  const s = (seconds % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}

export default function PomodoroTimer() {
  const [minInput, setMinInput] = useState("25");
  const [secInput, setSecInput] = useState("0");
  const [inputError, setInputError] = useState("");
  const [hasStartedOnce, setHasStartedOnce] = useState(false);
  const titleFlashRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const { permission, requestPermission, sendNotification } = useNotification();

  const stopTitleFlash = useCallback(() => {
    if (titleFlashRef.current) {
      clearInterval(titleFlashRef.current);
      titleFlashRef.current = null;
    }
    document.title = "番茄鐘 Pomodoro Timer";
  }, []);

  const startTitleFlash = useCallback(() => {
    let toggle = true;
    titleFlashRef.current = setInterval(() => {
      document.title = toggle ? "⏰ 時間到！" : "番茄鐘 Pomodoro Timer";
      toggle = !toggle;
    }, 1000);
  }, []);

  const handleFinish = useCallback(() => {
    if (permission === "granted") {
      sendNotification("番茄鐘結束！", {
        body: "專注時間結束，休息一下吧！",
        icon: "/icons/icon-192x192.png",
      });
    } else {
      startTitleFlash();
    }
  }, [permission, sendNotification, startTitleFlash]);

  const { remainingSeconds, status, durationMinutes, durationSeconds, setDuration, start, pause, resume, reset } =
    useTimer(handleFinish);

  // Sync inputs with duration when idle
  useEffect(() => {
    if (status === "idle") {
      setMinInput(durationMinutes.toString());
      setSecInput(durationSeconds.toString());
    }
  }, [durationMinutes, durationSeconds, status]);

  // Stop title flash when timer is reset
  useEffect(() => {
    if (status === "idle") stopTitleFlash();
  }, [status, stopTitleFlash]);

  // Cleanup on unmount
  useEffect(() => {
    return () => stopTitleFlash();
  }, [stopTitleFlash]);

  const handleStart = async () => {
    if (!hasStartedOnce) {
      setHasStartedOnce(true);
      await requestPermission();
    }
    start();
  };

  const applyDuration = (minutes: string, seconds: string) => {
    const m = Number.parseInt(minutes, 10);
    const s = Number.parseInt(seconds, 10);

    if (Number.isNaN(m) || Number.isNaN(s) || m < 0 || m > 99 || s < 0 || s > 59) {
      setInputError("分鐘 0–99，秒數 0–59");
      setMinInput(durationMinutes.toString());
      setSecInput(durationSeconds.toString());
      return;
    }
    if (m * 60 + s < 1) {
      setInputError("總時間至少需 1 秒");
      setMinInput(durationMinutes.toString());
      setSecInput(durationSeconds.toString());
      return;
    }
    const ok = setDuration(m, s);
    if (!ok) {
      setInputError("分鐘 0–99，秒數 0–59");
      setMinInput(durationMinutes.toString());
      setSecInput(durationSeconds.toString());
    } else {
      setInputError("");
    }
  };

  const handleMinBlur = () => applyDuration(minInput, secInput);
  const handleSecBlur = () => applyDuration(minInput, secInput);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") (e.target as HTMLInputElement).blur();
  };

  const isRunning = status === "running";
  const isPaused = status === "paused";
  const isFinished = status === "finished";
  const isIdle = status === "idle";

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#1a1a2e] text-white px-4">
      <div className="w-full max-w-sm flex flex-col items-center gap-8">
        {/* Title */}
        <h1 className="text-2xl font-semibold tracking-widest text-[#e94560] uppercase">
          番茄鐘
        </h1>

        {/* Timer display */}
        <div
          className={`relative flex items-center justify-center w-64 h-64 rounded-full border-4 ${
            isFinished
              ? "border-[#e94560] animate-pulse"
              : isRunning
              ? "border-[#e94560]"
              : "border-white/20"
          }`}
        >
          <span className="font-mono text-6xl font-bold tabular-nums tracking-tight">
            {formatTime(remainingSeconds)}
          </span>
        </div>

        {/* Finished message */}
        {isFinished && (
          <p className="text-[#e94560] text-xl font-semibold animate-bounce">
            時間到！
          </p>
        )}

        {/* Duration inputs — only when idle */}
        <div className="flex flex-col items-center gap-2">
          <label className="text-sm text-white/60">設定時間</label>
          <div className="flex items-center gap-2">
            <div className="flex flex-col items-center gap-1">
              <input
                type="number"
                min={0}
                max={99}
                value={minInput}
                disabled={!isIdle}
                onChange={(e) => { setMinInput(e.target.value); setInputError(""); }}
                onBlur={handleMinBlur}
                onKeyDown={handleKeyDown}
                className="w-16 text-center bg-white/10 border border-white/20 rounded-lg px-2 py-2 text-white text-lg
                  disabled:opacity-40 disabled:cursor-not-allowed
                  focus:outline-none focus:border-[#e94560]"
              />
              <span className="text-xs text-white/40">分</span>
            </div>
            <span className="text-2xl font-bold text-white/40 mb-4">:</span>
            <div className="flex flex-col items-center gap-1">
              <input
                type="number"
                min={0}
                max={59}
                value={secInput}
                disabled={!isIdle}
                onChange={(e) => { setSecInput(e.target.value); setInputError(""); }}
                onBlur={handleSecBlur}
                onKeyDown={handleKeyDown}
                className="w-16 text-center bg-white/10 border border-white/20 rounded-lg px-2 py-2 text-white text-lg
                  disabled:opacity-40 disabled:cursor-not-allowed
                  focus:outline-none focus:border-[#e94560]"
              />
              <span className="text-xs text-white/40">秒</span>
            </div>
          </div>
          {inputError && (
            <p className="text-[#e94560] text-xs">{inputError}</p>
          )}
        </div>

        {/* Controls */}
        <div className="flex gap-4">
          {isIdle && (
            <button
              onClick={handleStart}
              className="px-8 py-3 bg-[#e94560] rounded-full font-semibold text-white hover:bg-[#c73652] transition-colors"
            >
              開始
            </button>
          )}
          {isRunning && (
            <button
              onClick={pause}
              className="px-8 py-3 bg-white/10 rounded-full font-semibold text-white hover:bg-white/20 transition-colors"
            >
              暫停
            </button>
          )}
          {isPaused && (
            <button
              onClick={resume}
              className="px-8 py-3 bg-[#e94560] rounded-full font-semibold text-white hover:bg-[#c73652] transition-colors"
            >
              繼續
            </button>
          )}
          {(isRunning || isPaused || isFinished) && (
            <button
              onClick={reset}
              className="px-8 py-3 bg-white/10 rounded-full font-semibold text-white hover:bg-white/20 transition-colors"
            >
              重設
            </button>
          )}
        </div>

        {/* Notification permission hint */}
        {permission === "denied" && (
          <p className="text-xs text-white/40 text-center max-w-xs">
            通知權限已被拒絕，計時結束時將以頁面提示替代系統通知。
          </p>
        )}
        {permission === "unsupported" && (
          <p className="text-xs text-white/40 text-center max-w-xs">
            此瀏覽器不支援系統通知。
          </p>
        )}
      </div>
    </div>
  );
}
