"use client";

import React, { useEffect, ReactNode } from 'react';
import { createPortal } from 'react-dom';

export type ModalSize = 'default' | 'large' | 'fullscreen';

interface ModalProps {
  isOpen: boolean;
  onClose?: () => void;
  children: ReactNode;
  title?: string;
  /** default: dialog card; large: wider card; fullscreen: almost full viewport (e.g. image preview) */
  size?: ModalSize;
  /** @default true */
  closeOnBackdrop?: boolean;
  /** aria-label for the close control */
  closeLabel?: string;
}

export function Modal({
  isOpen,
  onClose,
  children,
  title,
  size = 'default',
  closeOnBackdrop = true,
  closeLabel = 'Zamknij'
}: ModalProps) {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && onClose) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  if (typeof document === 'undefined') return null;

  const backdropClick = () => {
    if (closeOnBackdrop && onClose) onClose();
  };

  const sizeClasses =
    size === 'fullscreen'
      ? 'w-[min(96vw,1600px)] max-h-[min(92vh,1200px)] flex flex-col min-h-0'
      : size === 'large'
        ? 'max-w-4xl w-full max-h-[90vh] overflow-auto'
        : 'max-w-lg w-full max-h-[90vh] overflow-auto';

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby={title ? 'modal-title' : undefined}
    >
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={backdropClick}
        aria-hidden="true"
      />
      <div
        className={`relative z-10 bg-[var(--bg-surface)] rounded-2xl shadow-2xl border border-gray-800 animate-in fade-in zoom-in-95 duration-200 ${sizeClasses}`}
        onClick={(e) => e.stopPropagation()}
      >
        {size === 'fullscreen' && onClose && (
          <button
            type="button"
            onClick={onClose}
            className="absolute top-3 right-3 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-black/50 text-3xl leading-none text-white transition-colors hover:bg-black/70 focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
            aria-label={closeLabel}
          >
            ×
          </button>
        )}

        {size !== 'fullscreen' && title && (
          <div className="relative border-b border-gray-800 px-6 py-4 pr-14">
            <h2 id="modal-title" className="text-2xl font-bold text-[var(--text-primary)]">
              {title}
            </h2>
            {onClose && (
              <button
                type="button"
                onClick={onClose}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded p-2 text-3xl leading-none text-[var(--text-muted)] transition-colors hover:text-white focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                aria-label={closeLabel}
              >
                ×
              </button>
            )}
          </div>
        )}

        {size !== 'fullscreen' && !title && onClose && (
          <button
            type="button"
            onClick={onClose}
            className="absolute right-3 top-3 z-20 rounded p-2 text-3xl leading-none text-[var(--text-muted)] transition-colors hover:text-white focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
            aria-label={closeLabel}
          >
            ×
          </button>
        )}

        {size === 'fullscreen' ? (
          <div className="flex max-h-[min(92vh,1200px)] min-h-0 w-full flex-1 items-center justify-center overflow-auto p-4 pt-14 sm:p-6 sm:pt-16">
            {children}
          </div>
        ) : (
          <div className="p-6">{children}</div>
        )}
      </div>
    </div>,
    document.body
  );
}
