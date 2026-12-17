import React, { useState } from 'react';
import { ArrowUpRight, Maximize2, Layers } from 'lucide-react';
import {
  DESTINATIONS,
  FILTER_TABS,
  type DestinationCategory,
  type PortfolioDestination,
} from '../data/portfolio';

interface ShowcaseGridProps {
  activeCategory: DestinationCategory;
  onCategoryChange: (category: DestinationCategory) => void;
  onOpenArtwork: (index: number) => void;
}

export const ShowcaseGrid: React.FC<ShowcaseGridProps> = ({
  activeCategory,
  onCategoryChange,
  onOpenArtwork,
}) => {
  const [collageFailed, setCollageFailed] = useState(false);

  const visibleItems =
    activeCategory === 'all'
      ? DESTINATIONS
      : DESTINATIONS.filter((item) => item.category === activeCategory);

  const getAnchorId = (item: PortfolioDestination) => {
    if (item.id === 'mantri-discord') return 'community';
    if (item.id === 'dev-blog') return 'blog';
    return undefined;
  };

  return (
    <section id="projects" className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-medium text-zinc-400">Directory</p>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-zinc-50 sm:text-3xl text-balance">
            Builds, Open Source &amp; Channels
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Filter portfolio links"
          className="flex flex-wrap items-center gap-1 rounded-xl border border-white/12 bg-[#0B0F1A]/85 p-1 backdrop-blur-md"
        >
          {FILTER_TABS.map((tab) => {
            const isActive = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onCategoryChange(tab.id)}
                className={`min-h-[36px] rounded-lg px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B705] ${
                  isActive
                    ? 'bg-[#F2B705] text-[#080B12]'
                    : 'text-zinc-300 hover:bg-white/10 hover:text-zinc-50'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {visibleItems.map((item) => {
          const isFeaturedCard = item.featured && item.image;

          if (isFeaturedCard) {
            return (
              <article
                key={item.id}
                id={getAnchorId(item)}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/12 bg-[#0B0F1A]/85 backdrop-blur-md transition-all duration-150 hover:-translate-y-0.5 hover:border-[#F2B705]/65 hover:bg-[#0F1524]/92 md:col-span-2"
              >
                <div className="grid h-full grid-cols-1 sm:grid-cols-12">
                  <div className="flex flex-col justify-between gap-6 p-6 sm:col-span-7 sm:p-7">
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-xs text-zinc-400">
                        <span className="font-mono tabular-nums text-[#F2B705]">{item.index}</span>
                        <span aria-hidden="true">·</span>
                        <span>{item.kicker}</span>
                      </div>
                      <h3 className="font-display text-2xl font-bold tracking-tight text-zinc-50">
                        {item.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-zinc-300">{item.description}</p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#F2B705] px-4 py-2 text-xs font-bold text-[#080B12] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#FACC15] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B705]"
                      >
                        <span>{item.ctaLabel}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>

                      <button
                        type="button"
                        onClick={() => onOpenArtwork(2)}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/15 bg-[#080B12]/50 px-3.5 py-2 text-xs font-semibold text-zinc-200 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-white/35 hover:text-zinc-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B705]"
                      >
                        <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Inspect Collage</span>
                      </button>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenArtwork(2)}
                    aria-label="Inspect Hubaka game archive collage"
                    className="relative min-h-[210px] overflow-hidden border-t border-white/10 bg-[#121826] sm:col-span-5 sm:min-h-full sm:border-t-0 sm:border-l focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#F2B705]"
                  >
                    {!collageFailed ? (
                      <img
                        src={item.image}
                        alt={item.imageAlt}
                        referrerPolicy="no-referrer"
                        onError={() => setCollageFailed(true)}
                        className="h-full w-full object-cover object-center transition-transform duration-200 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-4 text-zinc-400">
                        <Layers className="h-7 w-7 text-[#F2B705]" aria-hidden="true" />
                        <span className="text-xs font-medium">Game Archive Collage</span>
                      </div>
                    )}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080B12]/70 via-transparent to-transparent" />
                  </button>
                </div>
              </article>
            );
          }

          return (
            <article
              key={item.id}
              id={getAnchorId(item)}
              className="group flex flex-col justify-between gap-6 rounded-2xl border border-white/12 bg-[#0B0F1A]/85 p-6 backdrop-blur-md transition-all duration-150 hover:-translate-y-0.5 hover:border-[#F2B705]/65 hover:bg-[#0F1524]/92 sm:p-7"
            >
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs text-zinc-400">
                  <span className="font-mono tabular-nums text-[#F2B705]">{item.index}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.kicker}</span>
                </div>

                <h3 className="font-display text-xl font-bold tracking-tight text-zinc-50">
                  {item.title}
                </h3>

                <p className="text-sm leading-relaxed text-zinc-300">{item.description}</p>
              </div>

              <div>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold text-[#F2B705] whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#FACC15] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F2B705]"
                >
                  <span>{item.ctaLabel}</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};
