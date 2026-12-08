import { GAMES } from './data/games';

// What search engines and link previews are told about each page.
// scripts/prerender.mjs writes this into each page's HTML at build time;
// usePageMeta keeps the tab title in step while someone browses.

export const SITE_URL = 'https://rayleighstudios.com';
export const SITE_NAME = 'Rayleigh Studios';

const STUDIO = {
  '@type': 'Organization',
  '@id': `${SITE_URL}/#studio`,
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/icon-512.png`,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Costa Mesa',
    addressRegion: 'CA',
    addressCountry: 'US',
  },
  sameAs: ['https://www.youtube.com/@Rayleigh-Studios'],
};

const gamePages = Object.fromEntries(
  GAMES.map((game) => [
    game.path,
    {
      title: `${game.name} | ${game.tagline}`,
      description: `${game.pitch} From ${SITE_NAME}.`,
      image: game.shareImage,
      schema: {
        '@type': 'VideoGame',
        name: game.name,
        description: game.pitch,
        url: SITE_URL + game.path,
        image: SITE_URL + game.shareImage,
        applicationCategory: 'Game',
        sameAs: [game.steamUrl],
        author: { '@id': STUDIO['@id'] },
        publisher: { '@id': STUDIO['@id'] },
        ...game.schema,
      },
    },
  ])
);

const pressRelease = ({ game, headline, description, datePublished }) => ({
  title: `${game.name} press kit and announcement | ${SITE_NAME}`,
  description,
  image: game.shareImage,
  schema: {
    '@type': 'NewsArticle',
    headline,
    description,
    datePublished,
    image: SITE_URL + game.shareImage,
    about: { '@type': 'VideoGame', name: game.name, url: SITE_URL + game.path },
    author: { '@id': STUDIO['@id'] },
    publisher: { '@id': STUDIO['@id'] },
  },
});

const [bowlBig, dontCrack] = GAMES;

export const PAGES = {
  '/': {
    title: `${SITE_NAME} | Indie game studio behind Bowl Big and Don't Crack!`,
    description:
      "Rayleigh Studios is an independent game studio in Costa Mesa, California. We make Bowl Big, an incremental bowling game, and Don't Crack!, a rage platformer, both on Steam.",
    image: '/images/optimized/og/home.jpg',
    schema: { '@type': 'WebSite', name: SITE_NAME, url: SITE_URL, publisher: { '@id': STUDIO['@id'] } },
  },
  ...gamePages,
  '/bowl-big-press-release': pressRelease({
    game: bowlBig,
    headline:
      'This is Not Your Parents Bowling: Announcing an Exponential-Scaling Incremental Sports Title on Steam',
    description:
      'Press kit for Bowl Big, the incremental bowling game from Rayleigh Studios: announcement, fact sheet, logos, key art and trailer downloads.',
    datePublished: '2026-08-03',
  }),
  '/dontcrack-press-release': pressRelease({
    game: dontCrack,
    headline:
      "Rayleigh Studios Announces Don't Crack! A Vibrant, Rage-Inducing Platformer About Flying Home in a Fragile Eggshell",
    description:
      "Press kit for Don't Crack!, the rage-inducing platformer from Rayleigh Studios: announcement, fact sheet, logos, screenshots and trailer downloads.",
    datePublished: '2026-03-13',
  }),
};

export const NOT_FOUND = {
  title: `Page not found | ${SITE_NAME}`,
  description: 'That page does not exist. Find our games and press kits from the home page.',
  noindex: true,
};

// "/bowl-big/" and "/bowl-big.html" are the same page as "/bowl-big";
// "/index.html" is "/".
export function normalizePath(pathname) {
  const path = pathname
    .replace(/\/index\.html$/, '/')
    .replace(/\.html$/, '')
    .replace(/\/+$/, '');
  return path === '' ? '/' : path;
}

export function pageMeta(pathname) {
  return PAGES[normalizePath(pathname)] ?? NOT_FOUND;
}

export function canonicalUrl(pathname) {
  const path = normalizePath(pathname);
  return path === '/' ? `${SITE_URL}/` : SITE_URL + path;
}

// Structured data for one page: the page's own entity plus the studio it points to.
export function structuredData(pathname) {
  const page = PAGES[normalizePath(pathname)];
  if (!page) return null;
  return { '@context': 'https://schema.org', '@graph': [STUDIO, page.schema] };
}
