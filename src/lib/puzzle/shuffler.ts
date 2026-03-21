import { PuzzlePiece } from '@/types';

/**
 * Scatters pieces randomly across the given board dimensions.
 * Modifies the pieces in place or returns a new array with updated currentX and currentY.
 */
export function shufflePieces(
  pieces: PuzzlePiece[],
  boardWidth: number,
  boardHeight: number,
  pieceWidth: number,
  pieceHeight: number
): PuzzlePiece[] {
  return pieces.map(piece => {
    // We constrain the scatter so pieces don't land entirely off viewport.
    const maxX = Math.max(0, boardWidth - pieceWidth);
    const maxY = Math.max(0, boardHeight - pieceHeight);

    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;

    return {
      ...piece,
      currentX: randomX,
      currentY: randomY,
    };
  });
}
