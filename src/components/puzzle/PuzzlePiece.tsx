"use client";

import React, { useLayoutEffect, useRef } from 'react';
import { Image as KonvaImage, Group, Rect } from 'react-konva';
import type Konva from 'konva';
import { PuzzlePiece as PuzzlePieceType } from '@/types';

interface PuzzlePieceProps {
  piece: PuzzlePieceType;
  image: HTMLImageElement;
  pieceWidth: number;
  pieceHeight: number;
  scaledWidth: number;
  scaledHeight: number;
  onDragEnd: (id: string, x: number, y: number) => void;
}

export function PuzzlePiece({ piece, image, pieceWidth, pieceHeight, scaledWidth, scaledHeight, onDragEnd }: PuzzlePieceProps) {
  const groupRef = useRef<Konva.Group>(null);
  const isDraggingRef = useRef(false);

  // Imperative position: React re-renders must not reset Konva mid-drag; skip while user is dragging.
  useLayoutEffect(() => {
    if (isDraggingRef.current) return;
    const node = groupRef.current;
    if (!node) return;
    node.position({ x: piece.currentX, y: piece.currentY });
  }, [piece.currentX, piece.currentY]);

  const handleDragEnd = (e: Konva.KonvaEventObject<DragEvent>) => {
    isDraggingRef.current = false;
    const node = e.target as Konva.Group;
    onDragEnd(piece.id, node.x(), node.y());
  };

  const handleDragStart = (e: Konva.KonvaEventObject<DragEvent>) => {
    isDraggingRef.current = true;
    (e.target as Konva.Group).moveToTop();
  };

  const glowColor = '#4ade80';

  // Calculate target offset for the source image crop/offset
  // Since targetX/Y are grid indices, we multiply by pieceWidth/Height
  const offsetX = piece.targetX * pieceWidth;
  const offsetY = piece.targetY * pieceHeight;

  return (
    <Group
      ref={groupRef}
      draggable={!piece.isLocked}
      onDragEnd={handleDragEnd}
      onDragStart={handleDragStart}
    >
      <Group
        clipX={0}
        clipY={0}
        clipWidth={pieceWidth}
        clipHeight={pieceHeight}
      >
        <KonvaImage
          image={image}
          x={-offsetX}
          y={-offsetY}
          width={scaledWidth}
          height={scaledHeight}
          // Must receive pointer events — if all children use listening={false}, the Group is not draggable.
          // We draw the full image scaled to the board size, then offset negatively by target position, and clip!
        />
      </Group>
      
      {/* Visual Stroke + Glow */}
      <Rect
        x={0.5}
        y={0.5}
        width={pieceWidth - 1}
        height={pieceHeight - 1}
        stroke={piece.isPlaced ? glowColor : 'rgba(255,255,255,0.2)'}
        strokeWidth={piece.isPlaced ? 2 : 1}
        shadowColor={piece.isPlaced ? glowColor : 'black'}
        shadowBlur={piece.isPlaced ? 15 : 5}
        shadowOpacity={piece.isPlaced ? 0.8 : 0.3}
        shadowOffset={piece.isPlaced ? { x: 0, y: 0 } : { x: 2, y: 2 }}
        listening={false} // don't block drag events
      />
    </Group>
  );
}
