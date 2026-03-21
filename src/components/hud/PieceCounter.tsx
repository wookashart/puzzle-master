"use client";

import React from 'react';

interface PieceCounterProps {
  placed: number;
  total: number;
}

export function PieceCounter({ placed, total }: PieceCounterProps) {
  const isComplete = placed === total && total > 0;
  
  return (
    <div
      className={`flex min-w-[140px] flex-col items-center justify-center gap-1 rounded-lg border px-5 py-3 shadow-md transition-colors
      ${isComplete ? 'bg-[var(--accent)] text-[var(--bg-app)] border-[var(--accent)]' : 'bg-[var(--bg-surface)] text-[var(--text-primary)] border-gray-700'}
    `}
    >
      <span className="text-xs font-bold uppercase tracking-wide opacity-90">Ułożone</span>
      <div className="flex items-center justify-center gap-3 text-xl font-bold">
        <span className="text-2xl">🧩</span>
        <span>
          {placed} / {total}
        </span>
      </div>
    </div>
  );
}
