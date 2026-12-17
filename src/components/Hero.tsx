import React, { useState } from 'react';
import { ArrowUpRight, Maximize2, Gamepad2 } from './Icons';

interface HeroProps {
  onOpenArtwork: (index: number) => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenArtwork }) => {
  const [heroArtIndex, setHeroArtIndex] = useState(0);
  const heroArtSources = [
    '/assets/aistudio/web-background_8539c30b.png',
    '/public/assets/aistudio/web-background_8539c30b.png',
  ];

  return (
    <section id="top" className="mx-auto max-w-6xl px-4 pt-10 pb-12 sm:px-6 sm:pt-14 sm:pb-16 lg:px-8">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-10">
        <div className="flex flex-col justify-between gap-8 lg:col-span-7 lg:py-2">
          <div className="space-y-5">
            <p className="text-xs font-medium tracking-wide text-zinc-300">
              Bandung, Indonesia <span aria-hidden="true" className="mx-1.5 text-zinc-500">·</span> Unity &amp; Godot{' '}
              <span aria-hidden="true" className="mx-1.5 text-zinc-500">·</span> GNU Software
            </p>

            <h1 className="font-display text-[clamp(2.5rem,4.8vw,4.35rem)] font-extrabold leading-[1.03] tracking-tight text-zinc-50 text-balance drop-shadow-sm">
              Play the builds, not the bio.
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-zinc-200 sm:text-lg">
              Hi, I&apos;m Hubaka. I build games, tight gameplay systems, and free open-source tools from Bandung — crafted on Linux and shipped straight to players.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="https://hubahuba.itch.io/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#F2B705] px-5 py-2.5 text-sm font-bold text-[#080B12] whitespace-nowrap shrink-0 transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#FACC15] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B705]"
            >
              <span>Play on Itch.io</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="https://github.com/hubahuba2016/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/20 bg-[#0B0F1A]/80 px-5 py-2.5 text-sm font-semibold text-zinc-100 backdrop-blur-md whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-white/45 hover:bg-[#111728]/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B705]"
            >
              <span>Explore GitHub</span>
              <ArrowUpRight className="h-4 w-4 text-zinc-300" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => onOpenArtwork(0)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/15 bg-[#080B12]/65 px-4 py-2.5 text-sm font-medium text-zinc-200 backdrop-blur-md whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#F2B705]/60 hover:text-[#F2B705] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B705]"
            >
              <Maximize2 className="h-4 w-4" aria-hidden="true" />
              <span>View Artwork</span>
            </button>
          </div>
        </div>

        <div className="flex lg:col-span-5">
          <button
            type="button"
            onClick={() => onOpenArtwork(0)}
            aria-label="Inspect Hubaka Universe key artwork in full view"
            className="group relative flex min-h-[260px] w-full flex-col justify-end overflow-hidden rounded-2xl border border-white/20 bg-[#0B0F1A] text-left shadow-xl transition-all duration-150 hover:border-[#F2B705]/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B705] lg:h-full lg:min-h-[360px]"
          >
            {heroArtIndex < heroArtSources.length ? (
              <img
                src={heroArtSources[heroArtIndex]}
                alt="Low-poly sci-fi game battleground with a crowned blue tank boss, jetpack shooter, and survivor"
                referrerPolicy="no-referrer"
                onError={() => setHeroArtIndex((prev) => prev + 1)}
                className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-200 group-hover:scale-[1.03]"
              />
            ) : (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[#0B0F1A]/85 p-6 text-center">
                <Gamepad2 className="h-10 w-10 text-[#F2B705]" aria-hidden="true" />
                <span className="font-display text-lg font-bold text-zinc-100">Hubaka Key Art</span>
              </div>
            )}

            <div className="relative z-10 mt-auto flex items-end justify-between gap-4 bg-gradient-to-t from-[#080B12]/90 via-[#080B12]/40 to-transparent px-5 pt-16 pb-5">
              <div>
                <p className="font-mono text-xs text-[#F2B705]">Key Art · 01 / 03</p>
                <p className="mt-0.5 text-sm font-semibold text-zinc-50">
                  Hubaka Universe Battleground
                </p>
              </div>
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/20 bg-[#080B12]/80 text-zinc-100 transition-colors duration-150 group-hover:border-[#F2B705] group-hover:text-[#F2B705]">
                <Maximize2 className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>
          </button>
        </div>
      </div>

      <div className="mt-12 grid grid-cols-2 rounded-2xl border border-white/10 bg-[#0B0F1A]/80 backdrop-blur-md lg:grid-cols-4">
        <div className="border-b border-r border-white/10 p-5 lg:border-b-0">
          <p className="text-xs text-zinc-400">Engines</p>
          <p className="mt-1 font-display text-base font-bold text-zinc-100">Unity &amp; Godot</p>
        </div>
        <div className="border-b border-white/10 p-5 lg:border-b-0 lg:border-r">
          <p className="text-xs text-zinc-400">Open Source</p>
          <p className="mt-1 font-display text-base font-bold text-zinc-100">GNU Free Software</p>
        </div>
        <div className="border-r border-white/10 p-5">
          <p className="text-xs text-zinc-400">Community</p>
          <p className="mt-1 font-display text-base font-bold text-zinc-100">Mantri Dev Server</p>
        </div>
        <div className="p-5">
          <p className="text-xs text-zinc-400">Origin</p>
          <p className="mt-1 font-display text-base font-bold text-zinc-100">Bandung, Indonesia</p>
        </div>
      </div>
    </section>
  );
};
