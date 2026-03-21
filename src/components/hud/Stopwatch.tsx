"use client";

import React from 'react';

interface StopwatchProps {
  formattedTime: string;
}

export function Stopwatch({ formattedTime }: StopwatchProps) {
  return (
    <div className="flex min-w-[140px] flex-col items-center justify-center gap-1 rounded-lg border border-gray-700 bg-[var(--bg-surface)] px-5 py-3 shadow-md">
      <span className="text-xs font-bold uppercase tracking-wide text-[var(--text-muted)]">Czas</span>
      <div className="flex items-center justify-center gap-3">
        <span className="text-2xl">⏱️</span>
        <span className="font-mono text-2xl font-bold tracking-widest text-[var(--accent)]">
          {formattedTime}
        </span>
      </div>
    </div>
  );
}
