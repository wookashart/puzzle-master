"use client";

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { StartScreen } from '@/components/screens/StartScreen';
import { ImagePicker } from '@/components/screens/ImagePicker';
import { DifficultyPicker } from '@/components/screens/DifficultyPicker';
import { GameConfig, PuzzleImage } from '@/types';
import { useGame } from '@/hooks/useGame';
import { SESSION_OPEN_IMAGE_PICKER } from '@/lib/storage-keys';

export default function Home() {
  const router = useRouter();
  const { savedGame } = useGame();
  const [step, setStep] = useState<'start' | 'image' | 'difficulty'>('start');
  const [selectedImage, setSelectedImage] = useState<PuzzleImage | null>(null);

  useEffect(() => {
    if (sessionStorage.getItem(SESSION_OPEN_IMAGE_PICKER)) {
      sessionStorage.removeItem(SESSION_OPEN_IMAGE_PICKER);
      setStep('image');
    }
  }, []);

  const handleStart = () => {
    setStep('image');
  };

  const handleResume = () => {
    router.push('/game');
  };

  const handleImageSelect = (image: PuzzleImage) => {
    setSelectedImage(image);
    setStep('difficulty');
  };

  const handleDifficultySelect = (difficulty: any, pieceCount: number) => {
    if (!selectedImage) return;

    const config: GameConfig = {
      image: selectedImage,
      difficulty,
      pieceCount,
      gridCols: 0,
      gridRows: 0,
      shapeSeed: Math.floor(Math.random() * 0xFFFFFFFF)
    };

    if (typeof window !== 'undefined') {
      sessionStorage.setItem('puzzle-master:pending-config', JSON.stringify(config));
    }

    router.push('/game');
  };

  return (
    <main className="min-h-screen bg-[var(--bg-app)]">
      {step === 'start' && (
        <StartScreen 
          onStart={handleStart} 
          hasSavedGame={!!savedGame && !savedGame.isComplete} 
          onResume={handleResume} 
        />
      )}
      
      {step === 'image' && (
        <ImagePicker onSelect={handleImageSelect} />
      )}

      {step === 'difficulty' && (
        <DifficultyPicker onSelect={handleDifficultySelect} />
      )}
    </main>
  );
}
