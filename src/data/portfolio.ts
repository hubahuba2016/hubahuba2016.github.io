export type DestinationCategory = 'all' | 'builds' | 'community' | 'support';

export interface PortfolioDestination {
  id: string;
  index: string;
  category: Exclude<DestinationCategory, 'all'>;
  kicker: string;
  title: string;
  description: string;
  ctaLabel: string;
  href: string;
  featured?: boolean;
  image?: string;
  imageAlt?: string;
}

export interface GalleryArtwork {
  id: string;
  src: string;
  title: string;
  caption: string;
  alt: string;
}

export const GALLERY_ARTWORKS: GalleryArtwork[] = [
  {
    id: 'battleground-key-art',
    src: '/assets/aistudio/web-background_8539c30b.png',
    title: 'Hubaka Universe Key Art',
    caption: 'Low-poly battleground featuring the crowned tank boss, jetpack shooter, undead horde, and spiked arena.',
    alt: 'Low-poly sci-fi game battleground with a crowned blue tank boss, jetpack shooter, and survivor facing zombies',
  },
  {
    id: 'featured-scene',
    src: '/preview.png',
    title: 'Jetpack Build Scene',
    caption: 'Original build key art — armored jetpack shooter navigating industrial spiked pipes.',
    alt: 'Jetpack character in green armor firing toward spiked industrial pipes',
  },
  {
    id: 'game-collage',
    src: '/background.jpg',
    title: 'Hubaka Game Archive Collage',
    caption: 'Artwork collage featuring #stayhome, Isekai Manager, An Amateur Being, Ding Dong Dong, and arcade experiments.',
    alt: 'Collage of Hubaka indie games including Isekai Manager, #stayhome, An Amateur Being, and golden knight art',
  },
];

export const DESTINATIONS: PortfolioDestination[] = [
  {
    id: 'games-portfolio',
    index: '01',
    category: 'builds',
    kicker: 'Itch.io · Playable Builds',
    title: 'My Game Portfolio',
    description: 'Explore my games and experiments — built with Unity and Godot, ready to play in your browser or download.',
    ctaLabel: 'Play My Games',
    href: 'https://hubahuba.itch.io/',
    featured: true,
    image: '/background.jpg',
    imageAlt: 'Collage of Hubaka indie games and artwork',
  },
  {
    id: 'open-source',
    index: '02',
    category: 'builds',
    kicker: 'GitHub · GNU Free Software',
    title: 'My Open Source Projects',
    description: 'Explore my code, gameplay systems, and open-source software released for developers and Linux users.',
    ctaLabel: 'Visit My GitHub',
    href: 'https://github.com/hubahuba2016/',
  },
  {
    id: 'mantri-discord',
    index: '03',
    category: 'community',
    kicker: 'Discord · Mantri Game & Software',
    title: 'Mantri Discord Server',
    description: 'Join our community! Connect with fellow gamers, developers, and supporters of Mantri Game & Software Development.',
    ctaLabel: 'Join Our Discord',
    href: 'https://discord.gg/ywuqbbgcFY',
  },
  {
    id: 'dev-blog',
    index: '04',
    category: 'community',
    kicker: 'Blogspot · Linux & Game Dev',
    title: 'My Blog',
    description: 'Read my stories, development updates, and experiences as a Linux user and independent game developer.',
    ctaLabel: 'Read My Blog',
    href: 'https://hubakablog123.blogspot.com/',
  },
  {
    id: 'freelance',
    index: '05',
    category: 'support',
    kicker: 'Fastwork · Hire Me',
    title: 'Freelance Services',
    description: 'Interested in working together on gameplay systems, prototypes, or custom Unity and Godot development?',
    ctaLabel: 'View My Freelance Services',
    href: 'https://fastwork.id/byob/zzWQgP7nB9',
  },
  {
    id: 'trakteer',
    index: '06',
    category: 'support',
    kicker: 'Trakteer · Support',
    title: 'Support My Work',
    description: 'Enjoy my games and projects? You can support my journey as an independent game developer!',
    ctaLabel: 'Support Me on Trakteer',
    href: 'https://trakteer.id/hubaka-gs-obgef',
  },
  {
    id: 'linktree',
    index: '07',
    category: 'community',
    kicker: 'Linktree · Social Channels',
    title: 'Find Me Online',
    description: 'Connect with me across social media and other platforms in one place.',
    ctaLabel: 'Visit My Linktree',
    href: 'https://linktr.ee/hikicybersamurai',
  },
];

export const FILTER_TABS: { id: DestinationCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'builds', label: 'Games & Code' },
  { id: 'community', label: 'Community & Blog' },
  { id: 'support', label: 'Hire & Support' },
];
