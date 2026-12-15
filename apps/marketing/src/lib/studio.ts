// What brightbench.app says about the studio and its games, for the home page and Play.
// Each game has its own site, which is where its facts come from: keep these in step with
// apps/bigger-fish-site/src/lib/game.ts and apps/double-putt-site/src/lib/site.ts. Ghost Thread's site is its page
// here, and its facts come straight from src/lib/ghost-thread.ts.

import { circuits, ghostThread } from './ghost-thread.ts';

export const studio = {
  name: 'BrightBench',
  title: 'BrightBench: Family-friendly games and learning apps',
  tagline: 'Games to play. Apps to learn.',
  description:
    'BrightBench is an independent studio making family-friendly games and focused learning apps for kids.',
  /** What every game promises; both game sites say it word for word. */
  promise: 'No ads. No accounts. Plays offline.',
  developer: 'Kraig Strong',
} as const;

/** The studio's mark, a four-point spark, on a 24-unit square: for the header, the footer and the share images. */
export const sparkPath =
  'M12 1.5c.9 5.4 3.6 8.6 10.5 10.5-6.9 1.9-9.6 5.1-10.5 10.5-.9-5.4-3.6-8.6-10.5-10.5C8.4 10.1 11.1 6.9 12 1.5Z';

export type Game = {
  slug: string;
  name: string;
  /** The game's own site; a path for a game whose site is its page here. */
  url: string;
  /** Its App Store page, once it's there: Play shows Apple's Download badge, which is licensed only for an app on the store. */
  appStoreUrl?: string;
  /** Its site's address, which a test checks against `url`: "biggerfish.app". */
  domain: string;
  /** Its trailer, on its own site; a game without one there has no Watch link. */
  trailerUrl?: string;
  /** "A one-touch arcade game", finishing "… for iPhone and iPad". */
  genre: string;
  tagline: string;
  pitch: string[];
  facts: string[];
  /** Where it is in release. */
  status: string;
  icon: string;
  /** Its logo card (1200×630, the game's own share image): how the front door shows it. */
  keyArt: string;
  video: { src: string; poster: string; orientation: 'landscape' | 'portrait' };
  /** Decorative media gets no description; this is the game in words, for anyone who can't see it. */
  alt: string;
};

export const games: Game[] = [
  {
    slug: 'bigger-fish',
    name: 'Bigger Fish',
    url: 'https://biggerfish.app',
    domain: 'biggerfish.app',
    trailerUrl: 'https://biggerfish.app/#trailer',
    genre: 'A one-touch arcade game',
    tagline: 'Eat fast. Stay alive.',
    pitch: ['Eat smaller fish. Dodge bigger ones.', 'Win the food race.'],
    facts: ['5 worlds', '75 levels', 'iPhone and iPad'],
    // Out on the App Store since November 5, 2026 (game.releaseDay there).
    status: 'Live on the App Store',
    appStoreUrl: 'https://apps.apple.com/app/bigger-fish-eat-grow/id6819553069',
    icon: '/games/bigger-fish/icon.png',
    keyArt: '/games/bigger-fish/key-art.png',
    video: {
      orientation: 'landscape',
      poster: '/games/bigger-fish/hero-poster.jpg',
      src: '/games/bigger-fish/hero.mp4',
    },
    alt: 'The orange player fish swimming through blue water among bigger and smaller fish.',
  },
  {
    slug: 'double-putt',
    name: 'Double Putt',
    url: 'https://doubleputt.app',
    domain: 'doubleputt.app',
    trailerUrl: 'https://doubleputt.app/#trailer',
    genre: 'A mini golf puzzle game',
    tagline: 'One swing. Two greens.',
    pitch: ['Every swing plays two greens at once.', 'Find the one putt that drops both.'],
    facts: ['9 courses', '81 holes', 'iPhone and iPad'],
    // Out on the App Store since December 1, 2026.
    status: 'Live on the App Store',
    appStoreUrl: 'https://apps.apple.com/app/double-putt-mini-golf/id6823401929',
    icon: '/games/double-putt/icon.png',
    keyArt: '/games/double-putt/key-art.png',
    video: {
      orientation: 'portrait',
      poster: '/games/double-putt/hero-poster.jpg',
      src: '/games/double-putt/hero.mp4',
    },
    alt: 'Reflection: two matching greens side by side, one swing rolling both balls toward their cups.',
  },
  {
    slug: 'ghost-thread',
    name: ghostThread.name,
    url: '/ghost-thread',
    domain: 'brightbench.app/ghost-thread',
    genre: 'A one-touch racing game',
    tagline: ghostThread.tagline,
    pitch: ['Hold to steer up. Let go to steer down.', 'Find the straightest line through every corner.'],
    facts: [`${circuits.length} circuits`, `${circuits.length * 4} medals`, 'iPhone and iPad'],
    // Out on the App Store since November 6, 2026; its page's badge uses the same link (ghost-thread.ts).
    status: 'Live on the App Store',
    appStoreUrl: ghostThread.appStoreUrl,
    icon: '/games/ghost-thread/icon.png',
    // Its page's share image (app/(studio)/ghost-thread/opengraph-image.tsx), saved as a picture.
    keyArt: '/games/ghost-thread/key-art.png',
    video: { orientation: 'landscape', poster: ghostThread.video.poster, src: ghostThread.video.src },
    alt: ghostThread.video.alt,
  },
];
