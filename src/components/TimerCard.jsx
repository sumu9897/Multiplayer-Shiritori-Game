import React from "react";

export default function TimerCard({ timer, requiredStart, hasHistory }) {
  return (
    <div className="rounded-2xl border bg-white p-4 shadow flex flex-col">
      <div className="text-sm text-slate-600">Turn Timer</div>
      <div className="text-5xl font-bold mt-1" aria-live="polite">
        {timer}s
      </div>
      <div className="mt-2 text-sm">
        {!hasHistory ? (
          <span>First move: any valid English word (≥4 letters).</span>
        ) : (
          <span>
            Next word must start with "<strong className="text-green-500">{requiredStart?.toUpperCase()}</strong>"
          </span>
        )}
      </div>
    </div>
  );
}
