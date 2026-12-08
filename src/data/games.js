// One entry per game. The game pages, the home cards' links and the
// search metadata (src/seo.js) all read from here.
export const GAMES = [
  {
    slug: 'bowl-big',
    path: '/bowl-big',
    name: 'Bowl Big',
    tagline: 'Incremental bowling game on Steam',
    pitch:
      'An incremental bowling game where your goal is simple: make your score as big as possible. Upgrade pins, unlock multipliers, and keep chasing a bigger throw.',
    steamUrl: 'https://store.steampowered.com/app/4691240/Bowl_Big/',
    steamLabel: 'Wishlist on Steam',
    pressKitPath: '/bowl-big-press-release',
    capsule: {
      src: '/images/optimized/card-bowl-big-1232.webp',
      srcSet:
        '/images/optimized/card-bowl-big-640.webp 640w, /images/optimized/card-bowl-big-1232.webp 1232w',
      alt: 'Key art for Bowl Big, an incremental bowling game',
    },
    shareImage: '/images/optimized/og/bowl-big.jpg',
    trailer: {
      src: '/images/BowlBig/GIFS/trailer.mp4',
      poster: '/images/optimized/previews/bowlbig-bowlbigcapsules-07-page-background.webp',
      label: 'Bowl Big announcement trailer',
    },
    features: [
      {
        title: 'Topple hundreds of pins at once',
        text: 'Start with one then break past the classic ten-pin limit and trigger massive chain reactions of falling pins.',
      },
      {
        title: 'Deep tech tree upgrades',
        text: 'Unlock powerful upgrades to continuously scale your ball abilities, pin count, and score multipliers.',
      },
      {
        title: 'Tactical pin synergies and ball power presets',
        text: 'Deploy game-changing pin synergies to compound your point values, and swap custom ball presets to adapt to lane changes.',
      },
      {
        title: 'High-risk multipliers',
        text: 'Choose higher difficulty levels that add obstacles to the lane, exchanging a greater challenge for outrageous score multipliers.',
      },
    ],
    about: {
      heading: 'An incremental game about bowling',
      paragraphs: [
        'Bowl Big is an incremental bowling game for PC. It takes one of the oldest sports in the world and turns it into an exponential-scaling incremental game where the numbers go sky-high.',
        'Unlike a standard ten-pin bowling game, you start with a single pin. You scale up fast, unlocking a deep tech tree that upgrades every part of your game, until one pin has multiplied into hundreds and the lane is a physics-defying cascade.',
      ],
    },
    gallery: [],
    facts: [
      { label: 'Release', value: 'Late 2026' },
      { label: 'Platforms', value: 'PC (Steam)' },
      { label: 'Players', value: 'Single-player' },
      { label: 'Languages', value: 'English' },
    ],
    schema: {
      genre: ['Incremental game', 'Bowling', 'Sports'],
      gamePlatform: 'PC',
      playMode: 'SinglePlayer',
    },
  },
  {
    slug: 'dont-crack',
    path: '/dont-crack',
    name: "Don't Crack!",
    tagline: 'Rage platformer on Steam',
    pitch:
      "A vibrant rage platformer where you fly as an unhatched chick navigating the world from inside its fragile eggshell. Master precision controls, race the clock, and try not to crack!",
    steamUrl: 'https://store.steampowered.com/app/4163290/Dont_Crack/',
    steamLabel: 'Play on Steam',
    pressKitPath: '/dontcrack-press-release',
    capsule: {
      src: '/images/optimized/card-dont-crack-1232.webp',
      srcSet:
        '/images/optimized/card-dont-crack-640.webp 640w, /images/optimized/card-dont-crack-1232.webp 1232w',
      alt: "Key art for Don't Crack!, a rage platformer",
    },
    shareImage: '/images/optimized/og/dont-crack.jpg',
    trailer: {
      src: "/images/DontCrack/Don't Crack Trailer.mp4",
      poster: '/images/optimized/previews/dontcrack-screenshots-1.webp',
      label: "Don't Crack! gameplay trailer",
    },
    features: [
      {
        title: 'Fly as a fragile egg',
        text: 'Take control of an unhatched chick navigating the world from inside its delicate shell.',
      },
      {
        title: 'Precision platforming',
        text: 'Master tight, responsive flight mechanics that reward skill and timing.',
      },
      {
        title: 'Cartoon-styled chaos',
        text: 'Explore vibrant environments full of personality and playful danger.',
      },
      {
        title: 'Rage-inducing challenges',
        text: 'Push your limits through fast-paced, unforgiving levels.',
      },
      {
        title: 'Solo or co-op play',
        text: 'Tackle the journey alone or with a friend for twice the chaos.',
      },
      {
        title: 'Race the clock',
        text: 'Perfect your routes and beat level timers.',
      },
      {
        title: 'Climb the leaderboards',
        text: 'Compete globally for the fastest times and ultimate bragging rights.',
      },
    ],
    about: {
      heading: 'A rage platformer about a fragile egg',
      paragraphs: [
        "Don't Crack! is a rage platformer for PC where you fly as an unhatched chick, seeing the world from inside a fragile eggshell. Flap through vibrant cartoon environments, race the clock, and fight to stay un-cracked.",
        'It is built to be joyful and rage-inducing in equal measure: a precision platformer with a skill curve that rewards timing, quick thinking and perseverance. Play solo or in online co-op, then chase the fastest times on the global leaderboards.',
      ],
    },
    gallery: [1, 2, 4, 5].map((n, index) => ({
      src: `/images/optimized/previews/dontcrack-screenshots-${n}.webp`,
      alt: `Don't Crack! gameplay screenshot ${index + 1}`,
    })),
    facts: [
      { label: 'Release', value: 'March 13, 2026' },
      { label: 'Platforms', value: 'PC (Steam, Windows/Mac)' },
      { label: 'Players', value: 'Single-player, Co-op (online)' },
      { label: 'Languages', value: 'English' },
    ],
    schema: {
      genre: ['Rage platformer', 'Platformer'],
      gamePlatform: 'PC',
      playMode: ['SinglePlayer', 'CoOp'],
      datePublished: '2026-03-13',
    },
  },
];

export const gameBySlug = (slug) => GAMES.find((game) => game.slug === slug);

// A game's Steam store link, tagged so Steamworks' UTM report shows the visit
// came from this site. One link per game, used everywhere on the site.
export function steamLink(slug) {
  const url = new URL(gameBySlug(slug).steamUrl);
  url.searchParams.set('utm_source', 'rayleighstudios.com');
  url.searchParams.set('utm_medium', 'website');
  url.searchParams.set('utm_campaign', slug);
  return url.toString();
}
