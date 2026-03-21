import { useState, useCallback, useEffect } from 'react';
import { PuzzlePiece } from '@/types';
import { canSnap } from '@/lib/puzzle/snap';

export function usePuzzle(
  initialPieces: PuzzlePiece[],
  onWin: () => void
) {
  const [pieces, setPieces] = useState<PuzzlePiece[]>(initialPieces);

  useEffect(() => {
    setPieces(initialPieces);
  }, [initialPieces]);

  const handlePieceDragEnd = useCallback((
    id: string, 
    x: number, 
    y: number, 
    pieceWidth: number, 
    pieceHeight: number,
    boardOffsetX: number = 0,
    boardOffsetY: number = 0
  ) => {
    setPieces((prev) => {
      const newPieces = [...prev];
      const pieceIndex = newPieces.findIndex(p => p.id === id);
      if (pieceIndex === -1) return prev;

      const piece = newPieces[pieceIndex];
      // Do not allow dragging logic to modify a piece that is already locked
      if (piece.isLocked) return prev;

      // Calculate target pixel position based on grid indices and current board metrics
      const targetXPx = boardOffsetX + piece.targetX * pieceWidth;
      const targetYPx = boardOffsetY + piece.targetY * pieceHeight;

      const isSnapped = canSnap(x, y, targetXPx, targetYPx, pieceWidth, pieceHeight);
      
      newPieces[pieceIndex] = {
        ...piece,
        currentX: isSnapped ? targetXPx : x,
        currentY: isSnapped ? targetYPx : y,
        isPlaced: isSnapped,
        isLocked: isSnapped
      };

      // Check win condition
      const placedCount = newPieces.filter(p => p.isPlaced).length;
      if (placedCount === newPieces.length && newPieces.length > 0) {
        setTimeout(onWin, 50); // Small delay to let final snap render before showing win screen
      }

      return newPieces;
    });
  }, [onWin]);

  const placedCount = pieces.filter(p => p.isPlaced).length;

  return {
    pieces,
    setPieces,
    handlePieceDragEnd,
    placedCount,
    totalCount: pieces.length
  };
}
