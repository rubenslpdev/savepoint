import portrait from '../assets/imgs/portrait.jpeg'
import type {
  Game,
  GameCatalogEntry,
  PlayerProfile,
} from '../types/game'
import { getPlayerAvatarDataUri } from '../utils/pixelArt'

/** Reliable Steam CDN portrait cover art. */
export function getSteamCoverUrl(appId: number): string {
  return `https://cdn.cloudflare.steamstatic.com/steam/apps/${appId}/library_600x900.jpg`
}

/**
 * Simulated cartridge search catalog. The first five entries (isPreset: true)
 * power the one-click preset chips in the Add Game flow; the rest are available
 * through text search.
 */
export const PRESET_SEARCH_CATALOG: readonly GameCatalogEntry[] = [
  {
    id: 'chrono-trigger',
    title: 'Chrono Trigger',
    coverUrl: getSteamCoverUrl(613830),
    developer: 'Square',
    releaseYear: 1995,
    genres: ['RPG'],
    defaultPlatform: 'SNES',
    isPreset: true,
  },
  {
    id: 'hollow-knight',
    title: 'Hollow Knight',
    coverUrl: getSteamCoverUrl(367520),
    developer: 'Team Cherry',
    releaseYear: 2017,
    genres: ['Metroidvania', 'Action', 'Indie'],
    defaultPlatform: 'PC',
    isPreset: true,
  },
  {
    id: 'elden-ring',
    title: 'Elden Ring',
    coverUrl: getSteamCoverUrl(1245620),
    developer: 'FromSoftware',
    releaseYear: 2022,
    genres: ['RPG', 'Action'],
    defaultPlatform: 'PC',
    isPreset: true,
  },
  {
    id: 'celeste',
    title: 'Celeste',
    coverUrl: getSteamCoverUrl(504230),
    developer: 'Maddy Makes Games',
    releaseYear: 2018,
    genres: ['Platformer', 'Indie'],
    defaultPlatform: 'PC',
    isPreset: true,
  },
  {
    id: 'hades',
    title: 'Hades',
    coverUrl: getSteamCoverUrl(1145360),
    developer: 'Supergiant Games',
    releaseYear: 2020,
    genres: ['Roguelike', 'Action', 'Indie'],
    defaultPlatform: 'Switch',
    isPreset: true,
  },
  {
    id: 'stardew-valley',
    title: 'Stardew Valley',
    coverUrl: getSteamCoverUrl(413150),
    developer: 'ConcernedApe',
    releaseYear: 2016,
    genres: ['Simulation', 'RPG', 'Indie'],
    defaultPlatform: 'PC',
    isPreset: false,
  },
  {
    id: 'baldurs-gate-3',
    title: "Baldur's Gate 3",
    coverUrl: getSteamCoverUrl(1086940),
    developer: 'Larian Studios',
    releaseYear: 2023,
    genres: ['RPG', 'Strategy'],
    defaultPlatform: 'PC',
    isPreset: false,
  },
  {
    id: 'persona-5-royal',
    title: 'Persona 5 Royal',
    coverUrl: getSteamCoverUrl(1687950),
    developer: 'Atlus',
    releaseYear: 2019,
    genres: ['RPG'],
    defaultPlatform: 'PS5',
    isPreset: false,
  },
  {
    id: 'final-fantasy-vi',
    title: 'Final Fantasy VI',
    coverUrl: getSteamCoverUrl(1173820),
    developer: 'Square',
    releaseYear: 1994,
    genres: ['RPG'],
    defaultPlatform: 'SNES',
    isPreset: false,
  },
  {
    id: 'dragon-quest-xi-s',
    title: 'Dragon Quest XI S',
    coverUrl: getSteamCoverUrl(1295510),
    developer: 'Square Enix',
    releaseYear: 2017,
    genres: ['RPG'],
    defaultPlatform: 'Switch',
    isPreset: false,
  },
  {
    id: 'dark-souls-iii',
    title: 'Dark Souls III',
    coverUrl: getSteamCoverUrl(374320),
    developer: 'FromSoftware',
    releaseYear: 2016,
    genres: ['RPG', 'Action'],
    defaultPlatform: 'PC',
    isPreset: false,
  },
  {
    id: 'mass-effect-legendary-edition',
    title: 'Mass Effect Legendary Edition',
    coverUrl: getSteamCoverUrl(1328670),
    developer: 'BioWare',
    releaseYear: 2021,
    genres: ['RPG', 'Shooter'],
    defaultPlatform: 'PC',
    isPreset: false,
  },
  {
    id: 'nier-automata',
    title: 'NieR: Automata',
    coverUrl: getSteamCoverUrl(524220),
    developer: 'PlatinumGames',
    releaseYear: 2017,
    genres: ['RPG', 'Action'],
    defaultPlatform: 'PS4',
    isPreset: false,
  },
  {
    id: 'the-witcher-3',
    title: 'The Witcher 3: Wild Hunt',
    coverUrl: getSteamCoverUrl(292030),
    developer: 'CD Projekt Red',
    releaseYear: 2015,
    genres: ['RPG', 'Adventure'],
    defaultPlatform: 'PC',
    isPreset: false,
  },
  {
    id: 'disco-elysium',
    title: 'Disco Elysium',
    coverUrl: getSteamCoverUrl(632470),
    developer: 'ZA/UM',
    releaseYear: 2019,
    genres: ['RPG', 'Adventure', 'Indie'],
    defaultPlatform: 'PC',
    isPreset: false,
  },
  {
    id: 'outer-wilds',
    title: 'Outer Wilds',
    coverUrl: getSteamCoverUrl(753640),
    developer: 'Mobius Digital',
    releaseYear: 2019,
    genres: ['Adventure', 'Puzzle', 'Indie'],
    defaultPlatform: 'PC',
    isPreset: false,
  },
  {
    id: 'cuphead',
    title: 'Cuphead',
    coverUrl: getSteamCoverUrl(268910),
    developer: 'Studio MDHR',
    releaseYear: 2017,
    genres: ['Action', 'Platformer', 'Indie'],
    defaultPlatform: 'PC',
    isPreset: false,
  },
  {
    id: 'sea-of-stars',
    title: 'Sea of Stars',
    coverUrl: getSteamCoverUrl(1244090),
    developer: 'Sabotage Studio',
    releaseYear: 2023,
    genres: ['RPG', 'Adventure', 'Indie'],
    defaultPlatform: 'Switch',
    isPreset: false,
  },
  {
    id: 'undertale',
    title: 'Undertale',
    coverUrl: getSteamCoverUrl(391540),
    developer: 'Toby Fox',
    releaseYear: 2015,
    genres: ['RPG', 'Adventure', 'Indie'],
    defaultPlatform: 'PC',
    isPreset: false,
  },
  {
    id: 'tunic',
    title: 'Tunic',
    coverUrl: getSteamCoverUrl(553850),
    developer: 'Andrew Shouldice',
    releaseYear: 2022,
    genres: ['Adventure', 'Puzzle', 'Indie'],
    defaultPlatform: 'Switch',
    isPreset: false,
  },
  {
    id: 'balatro',
    title: 'Balatro',
    coverUrl: getSteamCoverUrl(2379780),
    developer: 'LocalThunk',
    releaseYear: 2024,
    genres: ['Roguelike', 'Strategy', 'Indie'],
    defaultPlatform: 'PC',
    isPreset: false,
  },
  {
    id: 'slay-the-spire',
    title: 'Slay the Spire',
    coverUrl: getSteamCoverUrl(646570),
    developer: 'Mega Crit',
    releaseYear: 2019,
    genres: ['Roguelike', 'Strategy', 'Indie'],
    defaultPlatform: 'PC',
    isPreset: false,
  },
  {
    id: 'vampire-survivors',
    title: 'Vampire Survivors',
    coverUrl: getSteamCoverUrl(1794680),
    developer: 'poncle',
    releaseYear: 2022,
    genres: ['Roguelike', 'Action', 'Indie'],
    defaultPlatform: 'PC',
    isPreset: false,
  },
  {
    id: 'dead-cells',
    title: 'Dead Cells',
    coverUrl: getSteamCoverUrl(588650),
    developer: 'Motion Twin',
    releaseYear: 2018,
    genres: ['Roguelike', 'Action', 'Indie'],
    defaultPlatform: 'PC',
    isPreset: false,
  },
  {
    id: 'the-elder-scrolls-v-skyrim',
    title: 'The Elder Scrolls V: Skyrim',
    coverUrl: getSteamCoverUrl(489830),
    developer: 'Bethesda Game Studios',
    releaseYear: 2011,
    genres: ['RPG', 'Adventure'],
    defaultPlatform: 'PC',
    isPreset: false,
  },
]

export const PRESET_GAMES: readonly GameCatalogEntry[] =
  PRESET_SEARCH_CATALOG.filter((entry) => entry.isPreset)

/** Case-insensitive catalog search across title, developer, and genres. */
export function searchGameCatalog(query: string): GameCatalogEntry[] {
  const normalized = query.trim().toLowerCase()
  if (!normalized) return []

  return PRESET_SEARCH_CATALOG.filter(
    (entry) =>
      entry.title.toLowerCase().includes(normalized) ||
      entry.developer.toLowerCase().includes(normalized) ||
      entry.genres.some((genre) => genre.toLowerCase().includes(normalized)),
  )
}

type CatalogGameDetails = Pick<
  Game,
  | 'platform'
  | 'hoursPlayed'
  | 'rating'
  | 'completed100Percent'
  | 'completionDate'
  | 'review'
>

function gameFromCatalog(
  catalogId: string,
  details: CatalogGameDetails,
): Game {
  const entry = PRESET_SEARCH_CATALOG.find((item) => item.id === catalogId)
  if (!entry) {
    throw new Error(`Unknown catalog game: ${catalogId}`)
  }

  return {
    id: entry.id,
    title: entry.title,
    coverUrl: entry.coverUrl,
    developer: entry.developer,
    releaseYear: entry.releaseYear,
    genres: [...entry.genres],
    platform: details.platform,
    hoursPlayed: details.hoursPlayed,
    rating: details.rating,
    completed100Percent: details.completed100Percent,
    completionDate: details.completionDate,
    review: details.review,
  }
}

const RPG_FANATIC_GAMES: Game[] = [
  gameFromCatalog('chrono-trigger', {
    platform: 'SNES',
    hoursPlayed: 42,
    rating: 5,
    completed100Percent: true,
    completionDate: '2023-04-14',
    review:
      'Time travel, unforgettable characters, and a soundtrack that still lives in my head. The definition of a timeless RPG.',
  }),
  gameFromCatalog('final-fantasy-vi', {
    platform: 'SNES',
    hoursPlayed: 48,
    rating: 5,
    completed100Percent: true,
    completionDate: '2023-08-22',
    review:
      'An ensemble cast with real stakes and one of the best villains in the genre. The pixel art holds up beautifully.',
  }),
  gameFromCatalog('the-witcher-3', {
    platform: 'PC',
    hoursPlayed: 88,
    rating: 5,
    completed100Percent: true,
    completionDate: '2023-12-01',
    review:
      'Side quests that feel like short stories and a world worth getting lost in. The expansions are essential too.',
  }),
  gameFromCatalog('elden-ring', {
    platform: 'PC',
    hoursPlayed: 135,
    rating: 5,
    completed100Percent: true,
    completionDate: '2024-03-10',
    review:
      'Every horizon hid a new mystery. Brutal, mysterious, and endlessly rewarding to explore.',
  }),
  gameFromCatalog('dragon-quest-xi-s', {
    platform: 'Switch',
    hoursPlayed: 74,
    rating: 4,
    completed100Percent: false,
    completionDate: '2024-06-29',
    review:
      'A classic comfort-food JRPG with gorgeous art and a charming cast. The pacing drags a little in act two.',
  }),
  gameFromCatalog('baldurs-gate-3', {
    platform: 'PC',
    hoursPlayed: 112,
    rating: 5,
    completed100Percent: true,
    completionDate: '2024-09-18',
    review:
      'Player freedom done right. My choices kept surprising me all the way to the final act.',
  }),
  gameFromCatalog('persona-5-royal', {
    platform: 'PS5',
    hoursPlayed: 96,
    rating: 5,
    completed100Percent: true,
    completionDate: '2025-02-07',
    review:
      'Style, music, and turn-based combat in perfect harmony. Royal adds the best kind of extra semester.',
  }),
  gameFromCatalog('dark-souls-iii', {
    platform: 'PC',
    hoursPlayed: 64,
    rating: 4,
    completed100Percent: true,
    completionDate: '2025-05-04',
    review:
      'Tight combat and memorable boss fights. A worthy finale to a legendary trilogy.',
  }),
  gameFromCatalog('the-elder-scrolls-v-skyrim', {
    platform: 'PC',
    hoursPlayed: 120,
    rating: 4,
    completed100Percent: false,
    completionDate: '2026-03-08',
    review:
      'Still finding new places to explore after all these years. Mods keep the dragon-filled sandbox alive.',
  }),
  gameFromCatalog('mass-effect-legendary-edition', {
    platform: 'PC',
    hoursPlayed: 92,
    rating: 5,
    completed100Percent: false,
    completionDate: '2024-11-23',
    review:
      'Replaying the whole trilogy was a blast. Choices carry weight and the crew feels like family.',
  }),
  gameFromCatalog('nier-automata', {
    platform: 'PS4',
    hoursPlayed: 55,
    rating: 4,
    completed100Percent: false,
    completionDate: '2024-02-19',
    review:
      'Thought-provoking story and fluid combat, though the side content can feel repetitive.',
  }),
]

const INDIE_EXPLORER_GAMES: Game[] = [
  gameFromCatalog('hollow-knight', {
    platform: 'PC',
    hoursPlayed: 38,
    rating: 5,
    completed100Percent: true,
    completionDate: '2023-06-11',
    review:
      'A hand-drawn world full of secrets and tight combat. It somehow keeps getting better the deeper you go.',
  }),
  gameFromCatalog('celeste', {
    platform: 'PC',
    hoursPlayed: 24,
    rating: 5,
    completed100Percent: true,
    completionDate: '2023-10-03',
    review:
      'Precision platforming with a surprisingly warm story. Every death felt like a lesson.',
  }),
  gameFromCatalog('hades', {
    platform: 'Switch',
    hoursPlayed: 46,
    rating: 5,
    completed100Percent: false,
    completionDate: '2024-01-27',
    review:
      'The combat loop is addictive and the voice acting makes every run feel fresh.',
  }),
  gameFromCatalog('stardew-valley', {
    platform: 'PC',
    hoursPlayed: 85,
    rating: 5,
    completed100Percent: false,
    completionDate: '2024-05-19',
    review:
      'A cozy farm sim that quietly eats entire weekends. My farm became a second home.',
  }),
  gameFromCatalog('disco-elysium', {
    platform: 'PC',
    hoursPlayed: 42,
    rating: 5,
    completed100Percent: true,
    completionDate: '2024-08-30',
    review:
      'The best-written RPG I have ever played. Every conversation is a small revelation.',
  }),
  gameFromCatalog('outer-wilds', {
    platform: 'PC',
    hoursPlayed: 27,
    rating: 5,
    completed100Percent: false,
    completionDate: '2024-12-14',
    review:
      'Knowledge is the only upgrade. The moment the solar system clicked into place was unforgettable.',
  }),
  gameFromCatalog('cuphead', {
    platform: 'PC',
    hoursPlayed: 18,
    rating: 4,
    completed100Percent: false,
    completionDate: '2025-01-08',
    review:
      'Gorgeous 1930s animation and tough-as-nails boss fights. Hard but never unfair.',
  }),
  gameFromCatalog('sea-of-stars', {
    platform: 'Switch',
    hoursPlayed: 34,
    rating: 4,
    completed100Percent: true,
    completionDate: '2025-03-21',
    review:
      'A love letter to classic JRPGs with modern pacing and fantastic pixel art.',
  }),
  gameFromCatalog('undertale', {
    platform: 'PC',
    hoursPlayed: 12,
    rating: 5,
    completed100Percent: true,
    completionDate: '2025-06-02',
    review:
      'Short, clever, and full of heart. It uses the language of RPGs in ways I did not expect.',
  }),
  gameFromCatalog('tunic', {
    platform: 'Switch',
    hoursPlayed: 19,
    rating: 4,
    completed100Percent: false,
    completionDate: '2026-02-20',
    review:
      'A tiny fox, a mysterious manual, and a world built around discovery. Charming from start to finish.',
  }),
]

export const MOCK_PROFILES: readonly PlayerProfile[] = [
  {
    id: 'rpg-fanatic',
    name: 'RPG Fanatic',
    playerName: 'X0_CaptainAlpaca_0X',
    tagline: 'Epic quests, deep builds, and 100-hour save files.',
    avatar: portrait,
    games: RPG_FANATIC_GAMES,
  },
  {
    id: 'indie-explorer',
    name: 'Indie Explorer',
    playerName: 'Milo',
    tagline: 'Handcrafted worlds, bold ideas, and hidden gems.',
    avatar: getPlayerAvatarDataUri('Milo'),
    games: INDIE_EXPLORER_GAMES,
  },
]

export const DEFAULT_PROFILE_ID = MOCK_PROFILES[0].id
