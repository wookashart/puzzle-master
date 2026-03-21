"use client";

import React, { useEffect, useState, useRef } from 'react';
import { Stage, Layer, Rect } from 'react-konva';
import { PuzzlePiece as PuzzlePieceType, GameConfig } from '@/types';
import { PuzzlePiece } from './PuzzlePiece';

interface PuzzleBoardProps {
  config: GameConfig;
  pieces: PuzzlePieceType[];
  onPieceDragEnd: (
    id: string, 
    x: number, 
    y: number, 
    pieceWidth: number, 
    pieceHeight: number,
    boardOffsetX: number,
    boardOffsetY: number
  ) => void;
}

export function PuzzleBoard({ config, pieces, onPieceDragEnd }: PuzzleBoardProps) {
  const [image, setImage] = useState<HTMLImageElement | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const img = new window.Image();
    img.src = config.image.src;
    img.onload = () => setImage(img);
  }, [config.image.src]);

  useEffect(() => {
    const updateDimensions = () => {
      if (containerRef.current) {
        setDimensions({
          width: containerRef.current.offsetWidth,
          height: containerRef.current.offsetHeight
        });
      }
    };

    updateDimensions();
    // Use Timeout to measure after full render layout
    setTimeout(updateDimensions, 100);
    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
  }, []);

  if (!image || dimensions.width === 0) {
    return (
      <div ref={containerRef} className="w-full h-full flex items-center justify-center bg-[var(--bg-game)]">
        <div className="animate-pulse text-[var(--accent)] text-2xl font-bold">Ładujemy puzzle…</div>
      </div>
    );
  }

  // Calculate scaled target puzzle size fitting the board with some padding
  const PADDING = 100;
  const availWidth = Math.max(100, dimensions.width - PADDING * 2);
  const availHeight = Math.max(100, dimensions.height - PADDING * 2);
  const imgAspect = image.width / image.height;
  const boardAspect = availWidth / availHeight;

  let scaledWidth = availWidth;
  let scaledHeight = availHeight;

  if (imgAspect > boardAspect) {
    scaledHeight = availWidth / imgAspect;
  } else {
    scaledWidth = availHeight * imgAspect;
  }

  const pieceWidth = scaledWidth / config.gridCols;
  const pieceHeight = scaledHeight / config.gridRows;

  // Center offset for the target canvas area (where grid starts)
  const boardOffsetX = (dimensions.width - scaledWidth) / 2;
  const boardOffsetY = (dimensions.height - scaledHeight) / 2;

  // We need to give Konva a scaled image. But KonvaImage scales automatically if we provide width/height!
  // However, PuzzlePiece draws the entire image and clips it. We need to tell the KonvaImage its target width/height.
  const scaledImageProps = {
    image: image,
    width: scaledWidth,
    height: scaledHeight
  };

  return (
    <div ref={containerRef} className="w-full h-full bg-[var(--bg-game)] relative overflow-hidden">
      <Stage 
        width={dimensions.width} 
        height={dimensions.height}
        pixelRatio={typeof window !== 'undefined' ? window.devicePixelRatio : 1}
      >
        <Layer>
          {/* Target Boundary Guide */}
          <Rect
            x={boardOffsetX}
            y={boardOffsetY}
            width={scaledWidth}
            height={scaledHeight}
            fill="transparent"
            stroke="rgba(255,255,255,0.05)"
            strokeWidth={2}
          />
          
          {/* Draw Pieces */}
          {pieces.map(piece => (
            <PuzzlePiece
              key={piece.id}
              piece={piece}
              image={image}
              pieceWidth={pieceWidth}
              pieceHeight={pieceHeight}
              scaledWidth={scaledWidth}
              scaledHeight={scaledHeight}
              onDragEnd={(id, x, y) => onPieceDragEnd(id, x, y, pieceWidth, pieceHeight, boardOffsetX, boardOffsetY)}
            />
          ))}
        </Layer>
      </Stage>
    </div>
  );
}
