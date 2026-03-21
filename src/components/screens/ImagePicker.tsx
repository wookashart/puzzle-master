"use client";
import React, { useRef } from 'react';
import { PREDEFINED_PUZZLES } from '@/data/puzzles';
import { PuzzleImage } from '@/types';
import { useImageLoader } from '@/hooks/useImageLoader';

interface ImagePickerProps {
  onSelect: (image: PuzzleImage) => void;
}

export function ImagePicker({ onSelect }: ImagePickerProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { loadFromFile, isLoading, error } = useImageLoader();
  
  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    const src = await loadFromFile(file);
    if (src) {
      const img = new window.Image();
      img.onload = () => {
        onSelect({
          id: `upload-${Date.now()}`,
          src,
          title: file.name,
          isUserProvided: true,
          orientation: img.width >= img.height ? 'landscape' : 'portrait',
          width: img.width,
          height: img.height
        });
      };
      img.src = src;
    }
  };

  return (
    <div className="container-picker animate-in fade-in duration-300">
      <h2 className="section-title">Wybierz obrazek</h2>
      
      {error && (
        <div className="bg-red-900/50 text-red-200 p-4 rounded-lg mb-8 max-w-lg text-center border border-red-700">
          {error}
        </div>
      )}

      {/* Predefined Gallery */}
      <div className="image-grid mb-12">
        {PREDEFINED_PUZZLES.map(puzzle => (
          <div 
            key={puzzle.id}
            onClick={() => onSelect(puzzle)}
            className="image-card"
          >
            <img 
              src={puzzle.src} 
              alt={puzzle.title} 
            />
            <div className="image-card-overlay">
              <span className="image-card-title">{puzzle.title}</span>
            </div>
          </div>
        ))}
      </div>

      <div>
        <input 
          type="file" 
          ref={fileInputRef} 
          className="hidden" 
          accept="image/png, image/jpeg, image/webp"
          onChange={handleFileChange}
        />
        <button 
          onClick={() => fileInputRef.current?.click()}
          disabled={isLoading}
          className="upload-button"
        >
          {isLoading ? 'Przetwarzanie…' : 'Wgraj obrazek z dysku'}
        </button>
      </div>
    </div>
  );
}
