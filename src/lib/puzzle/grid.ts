/**
 * Calculates the best grid dimensions to make the puzzle pieces as square as possible.
 *
 * @param pieceCount Target number of pieces (e.g., 25, 100, 500, 1000)
 * @param imageWidth Width of the image in pixels
 * @param imageHeight Height of the image in pixels
 * @returns An object with gridCols, gridRows, and the actual piece count.
 */
export function calculateGrid(pieceCount: number, imageWidth: number, imageHeight: number) {
  const aspectRatio = imageWidth / imageHeight;
  
  // Calculate rows based on maintaining aspect ratio: cols = rows * aspectRatio
  // rows * (rows * aspectRatio) = pieceCount  =>  rows^2 = pieceCount / aspectRatio
  let rows = Math.round(Math.sqrt(pieceCount / aspectRatio));
  
  // Prevent division by zero or a 0-row grid in edge cases
  if (rows < 1) rows = 1;
  
  const cols = Math.round(pieceCount / rows);

  return {
    gridCols: Math.max(1, cols),
    gridRows: rows,
    actualPieceCount: cols * rows,
  };
}
