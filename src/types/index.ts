// Image to puzzle
export interface PuzzleImage {
  id: string;
  src: string;                 // URL or ObjectURL (session only)
  title: string;
  isUserProvided: boolean;
  orientation: 'landscape' | 'portrait' | 'square';
  width?: number;
  height?: number;
}

// Game configuration
export interface GameConfig {
  image: PuzzleImage;
  difficulty: 'easy' | 'medium' | 'hard' | 'expert';
  pieceCount: number;          // 25 | 100 | 500 | 1000
  gridCols: number;
  gridRows: number;
  shapeSeed: number;           // random seed for piece shape generation (stored for save/resume)
}

// Single puzzle piece
export interface PuzzlePiece {
  id: string;
  index: number;               // target position (0..N-1)
  currentX: number;
  currentY: number;
  targetX: number;             // target grid column (0..cols-1)
  targetY: number;             // target grid row (0..rows-1)
  isPlaced: boolean;
  isLocked: boolean;           // true after snap — cannot be moved
}

// Game state
export interface GameState {
  config: GameConfig;
  pieces: PuzzlePiece[];
  elapsedSeconds: number;      // stopwatch
  isComplete: boolean;
  savedAt?: string;
}
