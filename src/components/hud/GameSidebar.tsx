"use client";

import React, { useState } from 'react';
import { Stopwatch } from './Stopwatch';
import { PieceCounter } from './PieceCounter';
import { Button } from '../ui/Button';
import { Modal } from '../ui/Modal';

interface GameSidebarProps {
  imageSrc: string;
  imageAlt?: string;
  formattedTime: string;
  placedCount: number;
  totalCount: number;
  onGiveUpClick: () => void;
}

export function GameSidebar({
  imageSrc,
  imageAlt = 'Miniatura układanki',
  formattedTime,
  placedCount,
  totalCount,
  onGiveUpClick
}: GameSidebarProps) {
  const [previewOpen, setPreviewOpen] = useState(false);

  return (
    <>
      <aside className="flex h-full w-[min(100%,280px)] shrink-0 flex-col gap-5 border-r border-gray-800 bg-[var(--bg-surface)]/95 p-4 shadow-lg md:p-5">
        <p className="text-center text-sm font-bold uppercase tracking-wide text-[var(--text-muted)]">
          Obrazek do ułożenia
        </p>
        <button
          type="button"
          onClick={() => setPreviewOpen(true)}
          className="mx-auto block w-[min(100%,200px)] max-w-[200px] min-w-0 cursor-pointer overflow-hidden rounded-xl border-2 border-gray-700 bg-black/20 shadow-md transition-transform hover:scale-[1.02] hover:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
          aria-label="Pokaż duży podgląd obrazka"
        >
          <img
            src={imageSrc}
            alt={imageAlt}
            className="block h-auto w-full max-w-[200px] object-cover"
            style={{ maxWidth: 200, width: '100%', height: 'auto' }}
          />
        </button>

        <div className="flex flex-col items-stretch gap-3">
          <Stopwatch formattedTime={formattedTime} />
          <PieceCounter placed={placedCount} total={totalCount} />
        </div>

        <div className="mt-auto pt-2">
          <Button variant="danger" size="md" onClick={onGiveUpClick} className="w-full shadow-lg">
            Zrezygnuj z gry
          </Button>
        </div>
      </aside>

      <Modal
        isOpen={previewOpen}
        onClose={() => setPreviewOpen(false)}
        size="fullscreen"
        closeLabel="Zamknij podgląd"
      >
        <img
          src={imageSrc}
          alt={imageAlt}
          className="max-h-[min(85vh,1000px)] w-auto max-w-full object-contain"
        />
      </Modal>
    </>
  );
}
