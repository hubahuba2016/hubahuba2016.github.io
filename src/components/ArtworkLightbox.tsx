import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GALLERY_ARTWORKS } from '../data/portfolio';

interface ArtworkLightboxProps {
  activeIndex: number | null;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
}

export const ArtworkLightbox: React.FC<ArtworkLightboxProps> = ({
  activeIndex,
  onClose,
  onSelectIndex,
}) => {
  const [failedIds, setFailedIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        onSelectIndex((activeIndex + 1) % GALLERY_ARTWORKS.length);
      } else if (event.key === 'ArrowLeft') {
        onSelectIndex((activeIndex - 1 + GALLERY_ARTWORKS.length) % GALLERY_ARTWORKS.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, onClose, onSelectIndex]);

  if (activeIndex === null) return null;

  const current = GALLERY_ARTWORKS[activeIndex];
  const isFailed = Boolean(failedIds[current.id]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={current.title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#080B12]/95 p-4 backdrop-blur-md sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative flex w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#0B0F1A]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-4">
          <div>
            <p className="font-mono text-xs tabular-nums text-[#F2B705]">
              0{activeIndex + 1} / 0{GALLERY_ARTWORKS.length}
            </p>
            <h2 className="font-display text-lg font-bold text-zinc-50">{current.title}</h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close artwork viewer"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-[#121826] text-zinc-100 transition-colors duration-150 hover:border-[#F2B705] hover:text-[#F2B705] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B705]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="relative flex max-h-[70vh] min-h-[280px] items-center justify-center bg-[#080B12] p-4">
          {!isFailed ? (
            <img
              src={current.src}
              alt={current.alt}
              referrerPolicy="no-referrer"
              onError={() => setFailedIds((prev) => ({ ...prev, [current.id]: true }))}
              className="max-h-[64vh] w-auto rounded-lg object-contain"
            />
          ) : (
            <div className="flex h-64 w-full items-center justify-center rounded-lg border border-white/10 bg-[#121826] text-sm text-zinc-400">
              Artwork unavailable
            </div>
          )}
        </div>

        <div className="flex flex-col gap-4 border-t border-white/10 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-zinc-300">{current.caption}</p>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() =>
                onSelectIndex((activeIndex - 1 + GALLERY_ARTWORKS.length) % GALLERY_ARTWORKS.length)
              }
              aria-label="Previous artwork"
              className="inline-flex h-10 items-center gap-1 rounded-lg border border-white/15 px-3 text-xs font-semibold text-zinc-200 transition-colors duration-150 hover:border-white/35 hover:text-zinc-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B705]"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              <span>Prev</span>
            </button>
            <button
              type="button"
              onClick={() => onSelectIndex((activeIndex + 1) % GALLERY_ARTWORKS.length)}
              aria-label="Next artwork"
              className="inline-flex h-10 items-center gap-1 rounded-lg border border-white/15 px-3 text-xs font-semibold text-zinc-200 transition-colors duration-150 hover:border-white/35 hover:text-zinc-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B705]"
            >
              <span>Next</span>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
