import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-white/10 bg-[#080B12]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 text-xs text-zinc-400 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <p>
          Hubaka Gs <span aria-hidden="true" className="mx-1.5 text-zinc-600">·</span> Bandung, Indonesia{' '}
          <span aria-hidden="true" className="mx-1.5 text-zinc-600">·</span> GNU AGPLv3
        </p>

        <div className="flex flex-wrap items-center gap-5">
          <a
            href="https://hubahuba.itch.io/"
            target="_blank"
            rel="noopener noreferrer"
            className="whitespace-nowrap transition-colors duration-150 hover:text-zinc-100"
          >
            Itch.io
          </a>
          <a
            href="https://github.com/hubahuba2016/"
            target="_blank"
            rel="noopener noreferrer"
            className="whitespace-nowrap transition-colors duration-150 hover:text-zinc-100"
          >
            GitHub
          </a>
          <a
            href="https://discord.gg/ywuqbbgcFY"
            target="_blank"
            rel="noopener noreferrer"
            className="whitespace-nowrap transition-colors duration-150 hover:text-zinc-100"
          >
            Discord
          </a>
          <a
            href="https://hubakablog123.blogspot.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="whitespace-nowrap transition-colors duration-150 hover:text-zinc-100"
          >
            Blog
          </a>
          <a
            href="https://linktr.ee/hikicybersamurai"
            target="_blank"
            rel="noopener noreferrer"
            className="whitespace-nowrap transition-colors duration-150 hover:text-zinc-100"
          >
            Linktree
          </a>
        </div>
      </div>
    </footer>
  );
};
