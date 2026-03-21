"use client";

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { GameConfig, PuzzlePiece } from '@/types';
import { useGame } from '@/hooks/useGame';
import { usePuzzle } from '@/hooks/usePuzzle';
import { calculateGrid } from '@/lib/puzzle/grid';
import { shufflePieces } from '@/lib/puzzle/shuffler';
import { GameSidebar } from '@/components/hud/GameSidebar';
import { WinScreen } from '@/components/screens/WinScreen';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import { SESSION_OPEN_IMAGE_PICKER } from '@/lib/storage-keys';
import dynamic from 'next/dynamic';

// Disable SSR for PuzzleBoard because react-konva depends on window/document and canvas
const PuzzleBoard = dynamic(() => import('@/components/puzzle/PuzzleBoard').then(mod => mod.PuzzleBoard), { ssr: false });

export default function GamePage() {
  const router = useRouter();
  const {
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
  } = useGame();

  const [isInitializing, setIsInitializing] = useState(true);
  const [showGiveUpConfirm, setShowGiveUpConfirm] = useState(false);

  const [initialPieces, setInitialPieces] = useState<PuzzlePiece[]>([]);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    if (savedGame && !activeConfig) {
      // Check if we started from resume
      const pendingJson = sessionStorage.getItem('puzzle-master:pending-config');
      if (!pendingJson) {
        resumeGame();
        setInitialPieces(savedGame.pieces);
        setIsInitializing(false);
        return;
      }
    }

    const pendingJson = sessionStorage.getItem('puzzle-master:pending-config');
    if (pendingJson) {
      const config: GameConfig = JSON.parse(pendingJson);
      sessionStorage.removeItem('puzzle-master:pending-config');

      const imgWidth = config.image.width || 1920;
      const imgHeight = config.image.height || 1080;

      const { gridCols, gridRows, actualPieceCount } = calculateGrid(config.pieceCount, imgWidth, imgHeight);
      config.gridCols = gridCols;
      config.gridRows = gridRows;
      config.pieceCount = actualPieceCount;

      const pieces: PuzzlePiece[] = [];

      for (let r = 0; r < gridRows; r++) {
        for (let c = 0; c < gridCols; c++) {
          const index = r * gridCols + c;
          pieces.push({
            id: `piece-${index}`,
            index,
            currentX: 0,
            currentY: 0,
            targetX: c, // column index
            targetY: r, // row index
            isPlaced: false,
            isLocked: false
          });
        }
      }

      // Scatter within the real game board (sidebar + padding), with estimated cell size so pieces stay on-canvas
      const sidebarReserve = 300;
      const pad = 120;
      const boardWidth = Math.max(320, window.innerWidth - sidebarReserve - pad);
      const boardHeight = Math.max(280, window.innerHeight - pad);
      const estPieceW = boardWidth / Math.max(gridCols, 1);
      const estPieceH = boardHeight / Math.max(gridRows, 1);

      const scattered = shufflePieces(pieces, boardWidth, boardHeight, estPieceW, estPieceH);

      startGame(config);
      setInitialPieces(scattered);
      setIsInitializing(false);
      return;
    }

    if (!activeConfig && !isInitializing) {
      router.push('/');
    }
  }, [savedGame, activeConfig, resumeGame, startGame, router, isInitializing]);

  const puzzle = usePuzzle(initialPieces, handleWin);

  useEffect(() => {
    if (isGameActive && !isWinScreen && puzzle.pieces.length > 0) {
      const timer = setTimeout(() => saveState(puzzle.pieces), 2000);
      return () => clearTimeout(timer);
    }
  }, [puzzle.pieces, isGameActive, isWinScreen, saveState]);

  const handleConfirmGiveUp = () => {
    giveUp();
    if (typeof window !== 'undefined') {
      sessionStorage.setItem(SESSION_OPEN_IMAGE_PICKER, '1');
    }
    router.push('/');
  };

  if (isInitializing || !activeConfig) {
    return (
      <div className="min-h-screen bg-[var(--bg-app)] flex flex-col items-center justify-center">
        <div className="animate-spin text-6xl mb-4">🧩</div>
        <h2 className="text-2xl font-bold text-[var(--accent)] animate-pulse">Przygotowujemy planszę…</h2>
      </div>
    );
  }

  return (
    <main className="fixed inset-0 overflow-hidden bg-[var(--bg-app)] text-[var(--text-primary)] select-none">
      {isWinScreen ? (
        <WinScreen finalTime={stopwatch.formatted} imageSrc={activeConfig.image.src} onPlayAgain={() => router.push('/')} />
      ) : (
        <div className="flex h-full w-full min-h-0 flex-row flex-nowrap items-stretch">
          <GameSidebar
            imageSrc={activeConfig.image.src}
            formattedTime={stopwatch.formatted}
            placedCount={puzzle.placedCount}
            totalCount={puzzle.totalCount}
            onGiveUpClick={() => setShowGiveUpConfirm(true)}
          />
          <div className="relative min-h-0 min-w-0 flex-1">
            <PuzzleBoard config={activeConfig} pieces={puzzle.pieces} onPieceDragEnd={puzzle.handlePieceDragEnd} />
          </div>
        </div>
      )}

      <ConfirmDialog
        isOpen={showGiveUpConfirm}
        title="Rezygnacja z gry"
        message="Czy na pewno chcesz zrezygnować z gry? Postęp w tej rozgrywce zostanie utracony."
        confirmText="Tak, rezygnuję"
        cancelText="Nie, wracam do gry"
        onConfirm={handleConfirmGiveUp}
        onCancel={() => setShowGiveUpConfirm(false)}
      />
    </main>
  );
}
