export type EdgeType = 'tab' | 'blank' | 'flat';

export interface PieceShapeData {
  top: EdgeType;
  right: EdgeType;
  bottom: EdgeType;
  left: EdgeType;
}

/**
 * Seeded PRNG: mulberry32.
 * Returns a number between 0 and 1.
 */
function mulberry32(a: number) {
  return function() {
    let t = a += 0x6D2B79F5;
    t = Math.imul(t ^ t >>> 15, t | 1);
    t ^= t + Math.imul(t ^ t >>> 7, t | 61);
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  }
}

/**
 * Generates tab/blank shape patterns for all puzzle pieces based on a seed.
 */
export function generateShapeData(cols: number, rows: number, seed: number): PieceShapeData[][] {
  const rng = mulberry32(seed);
  // Initialize empty shapes
  const shapes: PieceShapeData[][] = Array.from({ length: rows }, () => 
    Array.from({ length: cols }, () => ({ top: 'flat', right: 'flat', bottom: 'flat', left: 'flat' }))
  );
  
  // Assign edges
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      // Top edge matches bottom of the piece above
      const top: EdgeType = r === 0 ? 'flat' : (shapes[r - 1][c].bottom === 'tab' ? 'blank' : 'tab');
      // Left edge matches right of the piece to the left
      const left: EdgeType = c === 0 ? 'flat' : (shapes[r][c - 1].right === 'tab' ? 'blank' : 'tab');
      
      // Generate random right and bottom edges if it's not the border
      const right: EdgeType = c === cols - 1 ? 'flat' : (rng() > 0.5 ? 'tab' : 'blank');
      const bottom: EdgeType = r === rows - 1 ? 'flat' : (rng() > 0.5 ? 'tab' : 'blank');
      
      shapes[r][c] = { top, right, bottom, left };
    }
  }
  
  return shapes;
}
