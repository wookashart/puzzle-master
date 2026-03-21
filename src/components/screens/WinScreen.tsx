"use client";
import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Button } from '../ui/Button';

interface WinScreenProps {
  finalTime: string;
  imageSrc: string;
  onPlayAgain: () => void;
}

export function WinScreen({ finalTime, imageSrc, onPlayAgain }: WinScreenProps) {
  useEffect(() => {
    // Fire confetti sequence on mount
    const duration = 2.5 * 1000;
    const end = Date.now() + duration;

    const interval: any = setInterval(function() {
      if (Date.now() > end) {
        return clearInterval(interval);
      }
      confetti({
        particleCount: 80,
        startVelocity: 30,
        spread: 360,
        origin: {
          x: Math.random(),
          y: Math.random() - 0.2
        },
        colors: ['#4ade80', '#ffffff', '#e8f0e8'],
        disableForReducedMotion: true
      });
    }, 250);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="absolute inset-0 z-50 bg-[var(--bg-app)]/90 backdrop-blur flex flex-col items-center justify-center p-8 animate-in fade-in duration-1000">
      <h1 className="text-6xl md:text-8xl font-bold text-[var(--text-primary)] mb-6 drop-shadow-[0_0_20px_var(--accent)] text-center animate-bounce">
        Brawo!
      </h1>

      <div className="text-3xl text-[var(--text-muted)] mb-10 font-mono bg-[var(--bg-surface)] px-6 py-2 rounded-xl shadow-lg border border-gray-700">
        Czas: <span className="text-[var(--accent)] font-bold ml-2">{finalTime}</span>
      </div>

      <div className="relative w-full max-w-3xl aspect-video mb-12 rounded-2xl overflow-hidden shadow-[0_0_40px_rgba(74,222,128,0.3)] border-4 border-[var(--accent)]">
        <img
          src={imageSrc}
          alt="Ułożona układanka"
          className="w-full h-full object-contain bg-black/50"
        />
      </div>

      <Button size="lg" onClick={onPlayAgain} className="animate-in slide-in-from-bottom-8 duration-700">
        Jeszcze raz
      </Button>
    </div>
  );
}
