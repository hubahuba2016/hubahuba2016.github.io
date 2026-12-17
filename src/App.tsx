import { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ShowcaseGrid } from './components/ShowcaseGrid';
import { CollaborationBand } from './components/CollaborationBand';
import { ArtworkLightbox } from './components/ArtworkLightbox';
import { Footer } from './components/Footer';

import type { DestinationCategory } from './data/portfolio';

const MARQUEE_PHRASE =
  'playable builds · unity & godot · gnu free software · mantri discord · linux devlog · ';

export function App() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [activeCategory, setActiveCategory] = useState<DestinationCategory>('all');
  const [bgIndex, setBgIndex] = useState(0);
  const bgSources = [
    '/assets/aistudio/web-background_8539c30b.png',
    '/public/assets/aistudio/web-background_8539c30b.png',
  ];

  return (
    <div className="relative min-h-screen bg-[#080B12] text-zinc-100">
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        {bgIndex < bgSources.length && (
          <img
            src={bgSources[bgIndex]}
            alt=""
            referrerPolicy="no-referrer"
            onError={() => setBgIndex((prev) => prev + 1)}
            className="h-full w-full object-cover object-center opacity-100"
          />
        )}
        <div className="absolute inset-0 bg-[#080B12]/35" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080B12]/80 via-[#080B12]/30 to-transparent" />
      </div>

      <div className="relative z-10 flex min-h-screen flex-col">
        <Header onSelectSection={() => setActiveCategory('all')} />

        <main className="flex-1">
          <Hero onOpenArtwork={(index) => setLightboxIndex(index)} />

          <div
            aria-hidden="true"
            className="overflow-hidden border-y border-white/10 bg-[#080B12]/75 py-3 backdrop-blur-sm select-none"
          >
            <div className="flex w-max animate-marquee whitespace-nowrap font-mono text-xs tracking-wider text-zinc-300">
              <span>{MARQUEE_PHRASE.repeat(4)}</span>
              <span>{MARQUEE_PHRASE.repeat(4)}</span>
            </div>
          </div>

          <ShowcaseGrid
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
            onOpenArtwork={(index) => setLightboxIndex(index)}
          />

          <CollaborationBand />
        </main>

        <Footer />
      </div>

      <ArtworkLightbox
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelectIndex={(index) => setLightboxIndex(index)}
      />
    </div>
  );
}

export default App;
