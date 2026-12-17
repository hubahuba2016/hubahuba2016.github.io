import React from 'react';
import { ArrowUpRight } from 'lucide-react';

interface HeaderProps {
  onSelectSection: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onSelectSection }) => {
  return (
    <header className="sticky top-0 z-40 h-16 border-b border-white/10 bg-[#080B12]/80 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="font-display text-lg font-bold tracking-tight text-zinc-50 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#F2B705] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F2B705]"
        >
          Hubaka Gs
        </a>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-300">
          <a
            href="#projects"
            onClick={onSelectSection}
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-zinc-50 hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F2B705]"
          >
            Projects
          </a>
          <a
            href="#community"
            onClick={onSelectSection}
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-zinc-50 hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F2B705]"
          >
            Community
          </a>
          <a
            href="#blog"
            onClick={onSelectSection}
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-zinc-50 hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F2B705]"
          >
            Blog
          </a>
          <a
            href="#collaborate"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-zinc-50 hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F2B705]"
          >
            Hire Me
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <a
            href="https://hubahuba.itch.io/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#F2B705] px-4 py-2 text-xs font-bold text-[#090A0D] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#FACC15] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B705]"
          >
            <span>Play Builds</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </header>
  );
};
