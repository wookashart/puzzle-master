"use client";
import React from 'react';
import { DIFFICULTY_LEVELS, DifficultyLevel } from '@/data/difficulties';

interface DifficultyPickerProps {
  onSelect: (difficulty: DifficultyLevel, pieceCount: number) => void;
}

export function DifficultyPicker({ onSelect }: DifficultyPickerProps) {
  return (
    <div className="flex flex-col items-center p-8 max-w-4xl mx-auto animate-in fade-in zoom-in-95 duration-300">
      <h2 className="text-4xl text-[var(--text-primary)] font-bold mb-12">Wybierz trudność</h2>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full">
        {DIFFICULTY_LEVELS.map(level => (
          <button
            key={level.id}
            onClick={() => onSelect(level.id, level.pieceCount)}
            className="group flex items-center justify-between p-6 bg-[var(--bg-surface)] rounded-2xl border-2 border-gray-800 hover:border-[var(--accent)] hover:shadow-[0_0_15px_var(--success-glow)] transition-all text-left"
          >
            <div>
              <h3 className="text-2xl font-bold text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors mb-2">
                {level.label}
              </h3>
              <p className="text-[var(--text-muted)] text-lg">
                {level.pieceCount} puzzli
              </p>
            </div>
            <div className="text-[var(--text-muted)] group-hover:text-[var(--accent)] transition-colors text-3xl">
              →
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
