/**
 * MythicMixtapeStudios — editable content
 * Replace titles, blurbs, thumbs, and links here.
 */

export const studio = {
  name: "MythicMixtapeStudios",
  displayName: "Mythic Mixtape Studios™",
  handle: "@MythicMixtapeStudios",
  shortName: "MMS",
  tagline: "Enter the world of imagination.",
  aboutTitle: "About Mythic Mixtape Studios™",
  aboutTagline: "Same Planet. Different Frequency.",
  about: [
    "Mythic Mixtape Studios™ is an independent, multigenre creative entertainment studio exploring the intersection of music, cinematic storytelling, animation, puppetry, science fiction, fantasy, surreal comedy, and speculative philosophy.",
    "Our expanding fictional universe brings together original characters, musical performances, alternate timelines, imaginative narratives, and absurdist humor. From mysterious cosmic transmissions to dancing robots, prehistoric futures, and unconventional personalities, our productions celebrate creative freedom across genres, eras, and realities.",
  ],
  lexiconTitle: "The Mythic Mixtape Lexicon™",
  lexicon: [
    "The Mythic Mixtape Lexicon™ is an evolving reference guide to the recurring terminology, numerical symbolism, fictional mythology, narrative devices, and creative philosophy connecting our productions.",
    "Our signature symbolic broadcast frequency, 11.44 MHz, serves as a recognizable creative identifier across the Mythic Mixtape universe.",
    "Through genre fluidity, temporal paradoxes, and playful absurdity, the impossible becomes ordinary, the past becomes the future, and even the ridiculous has a mythology.",
    "We believe imaginative entertainment can be intellectually engaging, emotionally expressive, accessible, and delightfully ridiculous.",
  ],
  aboutClosing: [
    "Mythic Mixtape Studios™",
    "Where imagination knows no timeline.",
    "Same Planet. Different Frequency.",
  ],
  siteUrl: "https://www.mythicmixtapestudios.com",
  email: "studio@mythicmixtapestudios.com",
  logoSrc: "/channel-logo.png",
  youtubeUrl: "https://www.youtube.com/@MythicMixtapeStudios",
  /** Official LinkedIn — only set when a verified company URL exists */
  linkedInUrl: undefined as string | undefined,
  /**
   * Shopify storefront URL when ready (e.g. https://mythic-mixtape.myshopify.com).
   * Leave undefined until the Online Store is live — Shop section shows Coming soon.
   */
  shopUrl: undefined as string | undefined,
  shopLabel: "Open shop",
  stats: { videos: "YouTube", note: "Watch on channel" },
  ctaPrimary: { label: "Browse videos", href: "#videos" },
  ctaSecondary: { label: "Games", href: "#games" },
};

export const shop = {
  title: "Shop",
  intro:
    "Merchandise and digital products from Mythic Mixtape Studios™ — powered by Shopify when the store is ready.",
  comingSoon:
    "Store setup is in progress. Products and checkout will open here as soon as the Shopify storefront is published.",
  bullets: [
    "Studio merch & apparel",
    "Digital publications & downloads",
    "Secure checkout via Shopify",
  ],
};

export type VideoItem = {
  id: string;
  title: string;
  meta: string;
  duration?: string;
  thumb: string;
  accent: "magenta" | "cyan" | "purple" | "amber";
  href?: string;
};

export const videos: VideoItem[] = [
  {
    id: "vid-menace",
    title: "The Menace™ — Red Martian 🔴🖤",
    meta: "YouTube · Mythic Mixtape Studios™",
    thumb: "https://i.ytimg.com/vi/ZCxE6b7TjcM/maxresdefault.jpg",
    accent: "cyan",
    href: "https://www.youtube.com/watch?v=ZCxE6b7TjcM",
  },
  {
    id: "vid-goat",
    title: "🐐 THE GOAT™ — Cosmic Swagger 🛸",
    meta: "YouTube · Mythic Mixtape Studios™",
    thumb: "https://i.ytimg.com/vi/WsjtbRrAXvI/maxresdefault.jpg",
    accent: "magenta",
    href: "https://www.youtube.com/watch?v=WsjtbRrAXvI",
  },
  {
    id: "vid-damian-oro",
    title: "💍✨ Damián Oro™ — Gold on My Pinky",
    meta: "YouTube · Mythic Mixtape Studios™",
    thumb: "https://i.ytimg.com/vi/pe2CmQBpw5o/maxresdefault.jpg",
    accent: "purple",
    href: "https://www.youtube.com/watch?v=pe2CmQBpw5o",
  },
  {
    id: "vid-julian-azure",
    title: "Julian™ & Azure™ — Even the Ghosts Dance Here 💙👽",
    meta: "YouTube · Mythic Mixtape Studios™",
    thumb: "https://i.ytimg.com/vi/1j8dVK45NeI/maxresdefault.jpg",
    accent: "amber",
    href: "https://www.youtube.com/watch?v=1j8dVK45NeI",
  },
  {
    id: "vid-dj-tremendo",
    title: "🌴🎶 DJ Tremendo™ — Bloqueado | Latin Pop",
    meta: "YouTube · Mythic Mixtape Studios™",
    thumb: "https://i.ytimg.com/vi/B8n1ghPK7to/maxresdefault.jpg",
    accent: "magenta",
    href: "https://www.youtube.com/watch?v=B8n1ghPK7to",
  },
  {
    id: "vid-que-no",
    title: "Dr. Que No™ — Create. Don't Destroy.™ 🎨📡",
    meta: "YouTube · Mythic Mixtape Studios™",
    thumb: "https://i.ytimg.com/vi/LsH4-mvj0Hk/sddefault.jpg",
    accent: "cyan",
    href: "https://www.youtube.com/watch?v=LsH4-mvj0Hk",
  },
];

export type PlaylistItem = {
  id: string;
  title: string;
  meta: string;
  thumb: string;
  href: string;
  accent: "magenta" | "cyan" | "purple" | "amber";
};

/** YouTube playlists — uses each playlist’s custom cover art (not a video frame) */
export const playlists: PlaylistItem[] = [
  {
    id: "pl-silent-arts",
    title: "🗝️🎼 The Silent Arts™ | Avant-Garde | Music Beyond Words",
    meta: "Playlist",
    thumb: "/playlists/pl-silent-arts.jpg?v=20261221",
    href: "https://www.youtube.com/playlist?list=PLBhda8aq3Qyk",
    accent: "magenta",
  },
  {
    id: "pl-tea-with-oscar",
    title: "☕🌹 Tea with Oscar™ — A Gothic Novella",
    meta: "Playlist",
    thumb: "/playlists/pl-tea-with-oscar.jpg?v=20261221",
    href: "https://www.youtube.com/playlist?list=PLH7xN8Twnuf4",
    accent: "cyan",
  },
  {
    id: "pl-intellectual-puppet-society",
    title: "📡💜 The Intellectual Puppet Society™",
    meta: "Playlist",
    thumb: "/playlists/pl-intellectual-puppet-society.jpg?v=20261221",
    href: "https://www.youtube.com/playlist?list=PLBirl3PIk6vc",
    accent: "purple",
  },
  {
    id: "pl-unicorn-diaries",
    title: "🦄🪽 Unicorn Diaries™ | NEKbot & La Vieja",
    meta: "Playlist",
    thumb: "/playlists/pl-unicorn-diaries.jpg?v=20261221",
    href: "https://www.youtube.com/playlist?list=PLXkRbd7Zu-jM",
    accent: "amber",
  },
  {
    id: "pl-one-love-puppet-concert",
    title: "🥥🎶One Love Puppet Concert™",
    meta: "Playlist",
    thumb: "/playlists/pl-one-love-puppet-concert.jpg?v=20261221",
    href: "https://www.youtube.com/playlist?list=PLT2nlpJ-lS3Y",
    accent: "magenta",
  },
  {
    id: "pl-westerns",
    title: "🤠🛸 Westerns From Another Timeline™",
    meta: "Playlist",
    thumb: "/playlists/pl-westerns.jpg?v=20261221",
    href: "https://www.youtube.com/playlist?list=PLVBqHCBRe-lQ",
    accent: "cyan",
  },
  {
    id: "pl-radio",
    title: "📻🎤 Mythic Mixtape Radio™",
    meta: "Playlist",
    thumb: "/playlists/pl-radio.jpg?v=20261221",
    href: "https://www.youtube.com/playlist?list=PLQl6jaEIxlQI",
    accent: "purple",
  },
  {
    id: "pl-mcfarkle-christmas",
    title: "🎄 🎙️ A Very Crazy McFarkle™ Christmas Special",
    meta: "Playlist",
    thumb: "/playlists/pl-mcfarkle-christmas.jpg?v=20261221",
    href: "https://www.youtube.com/playlist?list=PLO2ktBdq0N1E",
    accent: "amber",
  },
  {
    id: "pl-science-of-groove",
    title: "🧪🪩 The Science of Groove™ | Hosted by Professor Quibble™.",
    meta: "Playlist",
    thumb: "/playlists/pl-science-of-groove.jpg?v=20261221",
    href: "https://www.youtube.com/playlist?list=PLLABQaF0q0IM",
    accent: "magenta",
  },
  {
    id: "pl-tiny-dancing-creatures",
    title: "🐾🪩 Tiny Dancing Creatures™ — Hosted by ¿What?™",
    meta: "Playlist",
    thumb: "/playlists/pl-tiny-dancing-creatures.jpg?v=20261221",
    href: "https://www.youtube.com/playlist?list=PLQ3_NojYuYCY",
    accent: "cyan",
  },
  {
    id: "pl-penny-trap",
    title: "🦎🪙 Penny Trap Reptilians™ | Hosted by Director Vellum™",
    meta: "Playlist",
    thumb: "/playlists/pl-penny-trap.jpg?v=20261221",
    href: "https://www.youtube.com/playlist?list=PLEzjvWEuC0B8",
    accent: "purple",
  },
  {
    id: "pl-spiritual-ambient",
    title: "🪷🕊️ Spiritual & Ambient Music™ — Hosted by Nadia Bennett™",
    meta: "Playlist",
    thumb: "/playlists/pl-spiritual-ambient.jpg?v=20261221",
    href: "https://www.youtube.com/playlist?list=PLbCtJe6t9jNQ",
    accent: "amber",
  },
  {
    id: "pl-mall-wrestleverse",
    title: "🏆🛍️ Interdimensional Mall WrestleVERSE™ | Hosted by Mallrat Royalty™",
    meta: "Playlist",
    thumb: "/playlists/pl-mall-wrestleverse.jpg?v=20261221",
    href: "https://www.youtube.com/playlist?list=PLODOhOrR-qx8",
    accent: "magenta",
  },
  {
    id: "pl-mythic-shorts",
    title: "⚡🎬 MYTHIC SHORTS™ — The Mythic Mixtape Collection",
    meta: "Playlist",
    thumb: "/playlists/pl-mythic-shorts.jpg?v=20261221",
    href: "https://www.youtube.com/playlist?list=PLGcbJcA62G3M",
    accent: "cyan",
  },
  {
    id: "pl-anime",
    title: "🌙🎼 Anime From Another Timeline™ | Hosted by Aeri™",
    meta: "Playlist",
    thumb: "/playlists/pl-anime.jpg?v=20261221",
    href: "https://www.youtube.com/playlist?list=PLEGD1K7_Hwkg",
    accent: "purple",
  },
  {
    id: "pl-haunted-worlds",
    title: "👻🌑 Haunted Worlds From Another Timeline™ — Hosted by Lucien Valentine™",
    meta: "Playlist",
    thumb: "/playlists/pl-haunted-worlds.jpg?v=20261221",
    href: "https://www.youtube.com/playlist?list=PLe_FWriTQDkA",
    accent: "amber",
  },
  {
    id: "pl-aliens",
    title: "👽🛸 Aliens From Another Timeline™ | Hosted by Observer 44™",
    meta: "Playlist",
    thumb: "/playlists/pl-aliens.jpg?v=20261221",
    href: "https://www.youtube.com/playlist?list=PLPFyJI2bNRfk",
    accent: "magenta",
  },
  {
    id: "pl-alma-latina",
    title: "🌹🎶 Alma Latina™ — Latin Soul",
    meta: "Playlist",
    thumb: "/playlists/pl-alma-latina.jpg?v=20261221",
    href: "https://www.youtube.com/playlist?list=PLE2R_YuCRf_I",
    accent: "cyan",
  },
  {
    id: "pl-scifi-action",
    title: "❄️🎮 Sci-Fi Action Adventure™ | Hosted by Agent Frostbite™",
    meta: "Playlist",
    thumb: "/playlists/pl-scifi-action.jpg?v=20261221",
    href: "https://www.youtube.com/playlist?list=PLQaUeHQnfRXE",
    accent: "purple",
  },
  {
    id: "pl-museum-bad-taste",
    title: "🖼️🍸 Museum of Bad Taste™",
    meta: "Playlist",
    thumb: "/playlists/pl-museum-bad-taste.jpg?v=20261221",
    href: "https://www.youtube.com/playlist?list=PLYlAzyZlRNXg",
    accent: "amber",
  },
  {
    id: "pl-news-another-timeline",
    title: "📡🦄 NEWS FROM ANOTHER TIMELINE™",
    meta: "Playlist",
    thumb: "/playlists/pl-news-another-timeline.jpg?v=20261221",
    href: "https://www.youtube.com/playlist?list=PLDq4Hg8HZxNY",
    accent: "magenta",
  },
  {
    id: "pl-one-billion-pink",
    title: "🦕🩷 One Billion Years Pink™ | Hosted by Amazonia™",
    meta: "Playlist",
    thumb: "/playlists/pl-one-billion-pink.jpg?v=20261221",
    href: "https://www.youtube.com/playlist?list=PLHVbkb9wD8ZM",
    accent: "cyan",
  },
  {
    id: "pl-fairy",
    title: "🦄✨ Fairy Tales From Another Dimension™",
    meta: "Playlist",
    thumb: "/playlists/pl-fairy.jpg?v=20261221",
    href: "https://www.youtube.com/playlist?list=PLSc-7eX8nhAE",
    accent: "purple",
  },
  {
    id: "pl-cosmos",
    title: "📻📡 Gulf Signal™ — Open Lines | Hosted by Dr. Cosmo™",
    meta: "Playlist",
    thumb: "/playlists/pl-cosmos.jpg?v=20261221",
    href: "https://www.youtube.com/playlist?list=PLLsyog7B-YYo",
    accent: "amber",
  },
  {
    id: "pl-dead-channels",
    title: "📺👽 DEAD CHANNELS™ — The Lost Broadcast Collection",
    meta: "Playlist",
    thumb: "/playlists/pl-dead-channels.jpg?v=20261221",
    href: "https://www.youtube.com/playlist?list=PLfWmKm4dqHTU",
    accent: "magenta",
  },
  {
    id: "pl-cartoons",
    title: "🎮📺 Cartoons & Video Games That Should Never Exist™ — Hosted by Jack Statik™",
    meta: "Playlist",
    thumb: "/playlists/pl-cartoons.jpg?v=20261221",
    href: "https://www.youtube.com/playlist?list=PLMnPOuLIM3nk",
    accent: "cyan",
  },
  {
    id: "pl-strange-devotion",
    title: "💜🎸 STRANGE DEVOTION™ | A Sci-Fi Space Rock Opera",
    meta: "Playlist",
    thumb: "/playlists/pl-strange-devotion.jpg?v=20261221",
    href: "https://www.youtube.com/playlist?list=PLXqMypnvjFGg",
    accent: "purple",
  },
  {
    id: "pl-puppets",
    title: "👽🎬 Puppets From Another Timeline™ | Hosted by The Martian™",
    meta: "Playlist",
    thumb: "/playlists/pl-puppets.jpg?v=20261221",
    href: "https://www.youtube.com/playlist?list=PLUuYhl6s2Iec",
    accent: "amber",
  },
  {
    id: "pl-hair-metal",
    title: "🎸🔥 Hair Metal From Another Timeline™ — Hosted by Nikki Neon™",
    meta: "Playlist",
    thumb: "/playlists/pl-hair-metal.jpg?v=20261221",
    href: "https://www.youtube.com/playlist?list=PLNJuVeKkq6Sc",
    accent: "magenta",
  },
  {
    id: "pl-cinema",
    title: "🎬🍿 Mythic Mixtape Cinema™ — Hosted by Billie Wilde™",
    meta: "Playlist",
    thumb: "/playlists/pl-cinema.jpg?v=20261221",
    href: "https://www.youtube.com/playlist?list=PLCmIez-MaFEw",
    accent: "cyan",
  },
  {
    id: "pl-robot-jams",
    title: "🤖🎶 ROBOT JAMS™ — Hosted by Cody™ (G-1001)",
    meta: "Playlist",
    thumb: "/playlists/pl-robot-jams.jpg?v=20261221",
    href: "https://www.youtube.com/playlist?list=PLclCWm5Q1dEQ",
    accent: "purple",
  },
];

export type GameStatus = "playable" | "in-development" | "coming-soon";

export type GameItem = {
  id: string;
  title: string;
  blurb: string;
  /** Badge label source — prefer `status`; `meta` kept for backwards compat */
  meta: string;
  /** Editable site status (not burned into art) */
  status: GameStatus;
  /** Local art path or omit for placeholder */
  thumb?: string;
  accent: "magenta" | "cyan" | "purple" | "amber";
  /** Playable titles only — makes the card a link */
  href?: string;
  /** Keep face/top of poster visible when cropping */
  thumbPosition?: "center" | "top";
};

export const gameStatusLabel: Record<GameStatus, string> = {
  playable: "Playable",
  "in-development": "In Development",
  "coming-soon": "Coming Soon",
};

export const games: GameItem[] = [
  {
    id: "game-candyland",
    title: "Candyland and Aliens",
    blurb:
      "Legendary consumable chaos — sweet worlds, stranger together. Sugar rush: always.",
    meta: "In Development",
    status: "in-development",
    thumb: "/games/candyland-aliens.jpg",
    accent: "magenta",
  },
  {
    id: "game-jack-static",
    title: "Jack Statik™ — Initiation Game",
    blurb:
      "Dead Channels™ with your host Jack Statik™ — mysteries, lost transmissions, puzzles, and the Initiation Game™.",
    meta: "In Development",
    status: "in-development",
    thumb: "/games/jack-static.jpg",
    accent: "purple",
    thumbPosition: "top",
  },
  {
    id: "game-picture-this",
    title: "Picture This! — An AI Story Roulette Game",
    blurb:
      "Image + your words = total mayhem. Visual Mad Libs™ from the PattyVERSE™.",
    meta: "In Development",
    status: "in-development",
    thumb: "/games/picture-this.jpg",
    accent: "cyan",
  },
  {
    id: "game-que-no",
    title: "¡QUE NO!™ — The Spanglish Game",
    blurb:
      "Palabras, frases, cultura, modismos — y actitud. With Dr. Que No™.",
    meta: "In Development",
    status: "in-development",
    thumb: "/games/que-no.jpg",
    accent: "amber",
  },
  {
    id: "game-pattyverse",
    title: "PattyVERSE™",
    blurb:
      "A larger interactive universe in the works. Foundation first — populate as assets are approved.",
    meta: "Coming Soon",
    status: "coming-soon",
    accent: "purple",
  },
];

/** @deprecated Prefer `games` + `playlists` — kept empty so old imports don’t break */
export type PortfolioItem = {
  id: string;
  title: string;
  blurb: string;
  href?: string;
  meta?: string;
};

export type PortfolioSection = {
  id: string;
  title: string;
  intro: string;
  accent: "cyan" | "magenta" | "purple";
  items: PortfolioItem[];
};

export const sections: PortfolioSection[] = [];

export type LibraryCategory = {
  id: string;
  title: string;
  blurb: string;
  icon: "book" | "audio" | "comic" | "flip" | "poetry" | "encyclopedia" | "lore" | "magazine" | "bilingual";
  meta: string;
};

/** Publishing Division — foundation catalog (populate titles later) */
export const library = {
  title: "Library",
  division: "Publishing Division",
  intro:
    "Dedicated to original literature, digital publications, illustrated storytelling and immersive reading and listening experiences.",
  featuresNote:
    "Digital reading, audiobook playback, and downloadable sales come online as titles are approved.",
  categories: [
    {
      id: "lib-ebooks",
      title: "Digital Books & eBooks",
      blurb: "Original long-form literature for screen reading.",
      icon: "book",
      meta: "Coming soon",
    },
    {
      id: "lib-audio",
      title: "Audiobooks & Narrated Stories",
      blurb: "Spoken-word and narrated studio storytelling.",
      icon: "audio",
      meta: "Coming soon",
    },
    {
      id: "lib-comics",
      title: "Comic Books & Graphic Novels",
      blurb: "Illustrated sequential stories from the mythic worlds.",
      icon: "comic",
      meta: "Coming soon",
    },
    {
      id: "lib-flip",
      title: "Interactive Digital Flipbooks",
      blurb: "Page-turn experiences built for the web.",
      icon: "flip",
      meta: "Coming soon",
    },
    {
      id: "lib-poetry",
      title: "Poetry & Short Stories",
      blurb: "Compact literary cuts and verse from the studio.",
      icon: "poetry",
      meta: "Coming soon",
    },
    {
      id: "lib-encyclopedia",
      title: "Illustrated Character Encyclopedias",
      blurb: "Profiles, art, and dossiers for the cast of characters.",
      icon: "encyclopedia",
      meta: "Coming soon",
    },
    {
      id: "lib-lore",
      title: "Fictional Universe Guides & Lore",
      blurb: "Maps, timelines, and guides across the multiverse.",
      icon: "lore",
      meta: "Coming soon",
    },
    {
      id: "lib-magazine",
      title: "Digital Magazines & Studio Publications",
      blurb: "Studio periodicals and special issues.",
      icon: "magazine",
      meta: "Coming soon",
    },
    {
      id: "lib-bilingual",
      title: "Educational & Bilingual Materials",
      blurb: "Learning resources with ES | EN support.",
      icon: "bilingual",
      meta: "Coming soon",
    },
  ] satisfies LibraryCategory[],
};

export const navLinks = [
  { href: "#videos", label: "Videos" },
  { href: "#games", label: "Games" },
  { href: "#playlists", label: "Playlists" },
  { href: "#library", label: "Library" },
  { href: "#shop", label: "Shop" },
  { href: "#about", label: "About" },
] as const;
