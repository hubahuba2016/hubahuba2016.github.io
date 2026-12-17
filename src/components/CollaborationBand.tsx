import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export const CollaborationBand: React.FC = () => {
  return (
    <section id="collaborate" className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="grid grid-cols-1 gap-6 border-t border-white/10 pt-12 md:grid-cols-2 md:gap-8">
        <div className="flex flex-col justify-between gap-6 rounded-2xl border border-white/12 bg-[#0B0F1A]/85 p-7 backdrop-blur-md sm:p-8">
          <div className="space-y-3">
            <p className="text-xs font-medium text-zinc-400">Hire Me · Fastwork</p>
            <h2 className="font-display text-2xl font-bold tracking-tight text-zinc-50 text-balance">
              Interested in working together?
            </h2>
            <p className="text-sm leading-relaxed text-zinc-300">
              Available for gameplay systems, game prototypes, Unity &amp; Godot engineering, and custom interactive tools.
            </p>
          </div>
          <div>
            <a
              href="https://fastwork.id/byob/zzWQgP7nB9"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#F2B705] px-5 py-2.5 text-sm font-bold text-[#080B12] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#FACC15] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B705]"
            >
              <span>View My Freelance Services</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-6 rounded-2xl border border-white/12 bg-[#0B0F1A]/85 p-7 backdrop-blur-md sm:p-8">
          <div className="space-y-3">
            <p className="text-xs font-medium text-zinc-400">Support My Work · Trakteer</p>
            <h2 className="font-display text-2xl font-bold tracking-tight text-zinc-50 text-balance">
              Back the next playable build.
            </h2>
            <p className="text-sm leading-relaxed text-zinc-300">
              Enjoy my games and free GNU software? Support my journey as an independent game developer from Indonesia.
            </p>
          </div>
          <div>
            <a
              href="https://trakteer.id/hubaka-gs-obgef"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/15 bg-[#121826]/90 px-5 py-2.5 text-sm font-semibold text-zinc-100 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#F2B705]/60 hover:text-[#F2B705] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B705]"
            >
              <span>Support Me on Trakteer</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
