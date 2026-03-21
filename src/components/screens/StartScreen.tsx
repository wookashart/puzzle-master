"use client";
import React from 'react';
import { Button } from '../ui/Button';

interface StartScreenProps {
  onStart: () => void;
  hasSavedGame?: boolean;
  onResume?: () => void;
}

export function StartScreen({ onStart, hasSavedGame, onResume }: StartScreenProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-8 text-center animate-in fade-in duration-500">
      <h1 className="text-5xl md:text-7xl font-bold text-[var(--text-primary)] mb-4 drop-shadow-lg tracking-tight">
        <span className="text-[var(--accent)]">Puzzle</span> Master
      </h1>
      <p className="text-xl md:text-2xl text-[var(--text-muted)] mb-12 max-w-2xl">
        Spokojna układanka dla całej rodziny — duży ekran i proste sterowanie.
      </p>

      <div className="flex flex-col gap-4">
        {hasSavedGame && onResume && (
          <Button size="lg" variant="secondary" onClick={onResume}>
            Wznów zapisaną grę
          </Button>
        )}
        <Button size="lg" onClick={onStart}>
          {hasSavedGame ? 'Nowa gra' : 'Zagraj'}
        </Button>
      </div>
    </div>
  );
}
