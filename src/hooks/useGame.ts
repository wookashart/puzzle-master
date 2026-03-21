import { useState, useCallback } from 'react';
import { GameConfig, GameState, PuzzlePiece } from '@/types';
import { useLocalStorage } from './useLocalStorage';
import { useStopwatch } from './useStopwatch';

const SAVE_KEY = 'puzzle-master:saved-game';

export function useGame() {
  const [savedGame, setSavedGame, removeSavedGame] = useLocalStorage<GameState | null>(SAVE_KEY, null);
  
  const [activeConfig, setActiveConfig] = useState<GameConfig | null>(null);
  const [isGameActive, setIsGameActive] = useState(false);
  const [isWinScreen, setIsWinScreen] = useState(false);

  const stopwatch = useStopwatch(0, isGameActive && !isWinScreen);

  const resumeGame = useCallback(() => {
    if (savedGame) {
      setActiveConfig(savedGame.config);
      stopwatch.reset(savedGame.elapsedSeconds);
      setIsWinScreen(false);
      setIsGameActive(true);
    }
  }, [savedGame, stopwatch]);

  const startGame = useCallback((config: GameConfig) => {
    setActiveConfig(config);
    stopwatch.reset(0);
    setIsWinScreen(false);
    setIsGameActive(true);
  }, [stopwatch]);

  const giveUp = useCallback(() => {
    setIsGameActive(false);
    setIsWinScreen(false);
    setActiveConfig(null);
    removeSavedGame();
    stopwatch.reset(0);
  }, [removeSavedGame, stopwatch]);

  const handleWin = useCallback(() => {
    setIsGameActive(false);
    setIsWinScreen(true);
    // Clear persisted save after win
    removeSavedGame();
  }, [removeSavedGame]);

  const saveState = useCallback((pieces: PuzzlePiece[]) => {
    if (!activeConfig || isWinScreen || !isGameActive) return;
    
    const stateToSave: GameState = {
      config: activeConfig,
      pieces,
      elapsedSeconds: stopwatch.seconds,
      isComplete: false,
      savedAt: new Date().toISOString()
    };
    
    setSavedGame(stateToSave);
  }, [activeConfig, isWinScreen, isGameActive, stopwatch.seconds, setSavedGame]);

  return {
    savedGame,
    resumeGame,
    activeConfig,
    isGameActive,
    isWinScreen,
    startGame,
    giveUp,
    handleWin,
    saveState,
    stopwatch
  };
}
