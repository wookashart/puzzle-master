import { GameConfig } from '@/types';

export type DifficultyLevel = GameConfig['difficulty'];

export interface DifficultyConfig {
  id: DifficultyLevel;
  label: string;
  pieceCount: number;
}

export const DIFFICULTY_LEVELS: DifficultyConfig[] = [
  { id: 'easy', label: 'Łatwy', pieceCount: 25 },
  { id: 'medium', label: 'Średni', pieceCount: 100 },
  { id: 'hard', label: 'Trudny', pieceCount: 500 },
  { id: 'expert', label: 'Ekspert', pieceCount: 1000 },
];
