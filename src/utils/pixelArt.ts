import type { SyntheticEvent } from 'react'

const OUTLINE = '#121826'
const TEXT_MAIN = '#e8e6df'

interface CoverPalette {
  sky: string
  far: string
  near: string
  accent: string
  highlight: string
  plate: string
}

const COVER_PALETTES: readonly CoverPalette[] = [
  {
    sky: '#121826',
    far: '#1e3d40',
    near: '#1e2f3f',
    accent: '#f2bd49',
    highlight: '#4db18b',
    plate: '#1e2f3f',
  },
  {
    sky: '#1e2f3f',
    far: '#453f30',
    near: '#121826',
    accent: '#e96a55',
    highlight: '#d5ba7c',
    plate: '#453f30',
  },
  {
    sky: '#121826',
    far: '#1e3d40',
    near: '#1e2f3f',
    accent: '#4db18b',
    highlight: '#d5ba7c',
    plate: '#1e3d40',
  },
  {
    sky: '#1e2f3f',
    far: '#453f30',
    near: '#121826',
    accent: '#d5ba7c',
    highlight: '#f2bd49',
    plate: '#453f30',
  },
  {
    sky: '#121826',
    far: '#1e3d40',
    near: '#1e2f3f',
    accent: '#e96a55',
    highlight: '#f2bd49',
    plate: '#1e2f3f',
  },
]

interface AvatarPalette {
  background: string
  skin: string
  hair: string
  shirt: string
  accent: string
}

const AVATAR_PALETTES: readonly AvatarPalette[] = [
  {
    background: '#1e3d40',
    skin: '#d5ba7c',
    hair: '#453f30',
    shirt: '#1e2f3f',
    accent: '#f2bd49',
  },
  {
    background: '#1e2f3f',
    skin: '#e8c9a0',
    hair: '#937649',
    shirt: '#453f30',
    accent: '#4db18b',
  },
  {
    background: '#453f30',
    skin: '#c99a6b',
    hair: '#121826',
    shirt: '#1e3d40',
    accent: '#e96a55',
  },
  {
    background: '#1e2f3f',
    skin: '#e0b58c',
    hair: '#d5ba7c',
    shirt: '#1e3d40',
    accent: '#f2bd49',
  },
]

function hashString(value: string): number {
  let hash = 2166136261
  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index)
    hash = Math.imul(hash, 16777619)
  }
  return hash >>> 0
}

function createRng(seed: number): () => number {
  let state = seed || 1
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0
    return state / 4294967296
  }
}

function escapeXml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;')
}

function truncateLabel(title: string, maxLength: number): string {
  const upper = title.trim().toUpperCase()
  if (upper.length <= maxLength) return upper
  return `${upper.slice(0, maxLength - 1).trimEnd()}…`
}

/**
 * Deterministic, crisp pixel-art SVG cover used whenever remote cover art
 * fails to load. Returned as a data URI so it can be assigned to img.src.
 */
export function getPixelCoverFallback(title: string): string {
  const hash = hashString(title)
  const palette = COVER_PALETTES[hash % COVER_PALETTES.length]
  const rng = createRng(hash)
  const label = escapeXml(truncateLabel(title, 13))

  const stars: string[] = []
  for (let index = 0; index < 10; index += 1) {
    const x = 8 + Math.floor(rng() * 13) * 8
    const y = 8 + Math.floor(rng() * 8) * 8
    const size = rng() > 0.65 ? 4 : 3
    const fill = rng() > 0.7 ? palette.accent : TEXT_MAIN
    stars.push(
      `<rect x="${x}" y="${y}" width="${size}" height="${size}" fill="${fill}"/>`,
    )
  }

  const sunX = 78 + Math.floor(rng() * 2) * 10
  const sunY = 16
  const farMountains: string[] = []
  const nearMountains: string[] = []

  for (let column = 0; column < 12; column += 1) {
    const x = column * 10
    const farHeight = (2 + Math.floor(rng() * 4)) * 10
    farMountains.push(
      `<rect x="${x}" y="${104 - farHeight}" width="10" height="${farHeight + 8}" fill="${palette.far}"/>`,
    )
    if (farHeight >= 40) {
      farMountains.push(
        `<rect x="${x + 3}" y="${104 - farHeight}" width="4" height="6" fill="${TEXT_MAIN}"/>`,
      )
    }

    const nearHeight = (1 + Math.floor(rng() * 3)) * 10
    nearMountains.push(
      `<rect x="${x}" y="${112 - nearHeight}" width="10" height="${nearHeight + 4}" fill="${palette.near}"/>`,
    )
  }

  const svg = [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 160" shape-rendering="crispEdges">`,
    `<rect width="120" height="160" fill="${OUTLINE}"/>`,
    `<rect x="4" y="4" width="112" height="152" fill="${palette.sky}"/>`,
    ...stars,
    `<rect x="${sunX + 4}" y="${sunY}" width="12" height="20" fill="${palette.accent}"/>`,
    `<rect x="${sunX}" y="${sunY + 4}" width="20" height="12" fill="${palette.accent}"/>`,
    `<rect x="${sunX + 4}" y="${sunY + 4}" width="12" height="12" fill="${palette.highlight}"/>`,
    ...farMountains,
    ...nearMountains,
    `<rect x="4" y="112" width="112" height="44" fill="#1f2f36"/>`,
    `<rect x="4" y="112" width="112" height="4" fill="${OUTLINE}"/>`,
    `<rect x="8" y="118" width="104" height="32" fill="${OUTLINE}"/>`,
    `<rect x="12" y="122" width="96" height="24" fill="${palette.plate}"/>`,
    `<rect x="12" y="122" width="96" height="3" fill="${palette.accent}"/>`,
    `<text x="60" y="138" text-anchor="middle" font-family="monospace" font-size="11" font-weight="bold" fill="${palette.accent}">${label}</text>`,
    `<rect x="4" y="4" width="112" height="152" fill="none" stroke="${OUTLINE}" stroke-width="8"/>`,
    `</svg>`,
  ].join('')

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
}

/**
 * React onError handler factory for game covers. Swaps a failed remote image
 * for the deterministic pixel-art fallback exactly once.
 */
export function getCoverFallbackHandler(
  title: string,
): (event: SyntheticEvent<HTMLImageElement>) => void {
  return (event) => {
    const image = event.currentTarget
    if (image.dataset.fallbackApplied === 'true') return
    image.dataset.fallbackApplied = 'true'
    image.src = getPixelCoverFallback(title)
  }
}

/** Deterministic medieval RPG portrait returned as an SVG data URI. */
export function getPlayerAvatarDataUri(seed: string): string {
  const hash = hashString(seed)
  const palette = AVATAR_PALETTES[hash % AVATAR_PALETTES.length]
  const hasHeadband = (hash & 1) === 0
  const hasShades = (hash & 2) === 0

  const headband = hasHeadband
    ? `<rect x="5" y="6" width="10" height="1" fill="${palette.accent}"/>`
    : ''
  const eyes = hasShades
    ? `<rect x="8" y="9" width="4" height="1" fill="${OUTLINE}"/>`
    : [
        `<rect x="8" y="9" width="1" height="2" fill="${OUTLINE}"/>`,
        `<rect x="11" y="9" width="1" height="2" fill="${OUTLINE}"/>`,
      ].join('')

  const svg = [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" shape-rendering="crispEdges">`,
    `<rect width="20" height="20" fill="${OUTLINE}"/>`,
    `<rect x="1" y="1" width="18" height="18" fill="${palette.background}"/>`,
    `<rect x="2" y="2" width="2" height="2" fill="${palette.accent}"/>`,
    `<rect x="16" y="2" width="2" height="2" fill="${palette.accent}"/>`,
    `<rect x="6" y="3" width="8" height="1" fill="${palette.hair}"/>`,
    `<rect x="5" y="4" width="10" height="2" fill="${palette.hair}"/>`,
    `<rect x="4" y="6" width="1" height="5" fill="${palette.hair}"/>`,
    `<rect x="15" y="6" width="1" height="5" fill="${palette.hair}"/>`,
    `<rect x="6" y="6" width="8" height="1" fill="${palette.hair}"/>`,
    `${headband}`,
    `<rect x="6" y="7" width="8" height="6" fill="${palette.skin}"/>`,
    `<rect x="5" y="8" width="1" height="3" fill="${palette.skin}"/>`,
    `<rect x="14" y="8" width="1" height="3" fill="${palette.skin}"/>`,
    `${eyes}`,
    `<rect x="9" y="11" width="2" height="1" fill="${palette.hair}"/>`,
    `<rect x="9" y="13" width="2" height="1" fill="${palette.skin}"/>`,
    `<rect x="3" y="14" width="14" height="4" fill="${palette.shirt}"/>`,
    `<rect x="2" y="14" width="2" height="2" fill="${palette.accent}"/>`,
    `<rect x="16" y="14" width="2" height="2" fill="${palette.accent}"/>`,
    `<rect x="4" y="15" width="12" height="1" fill="${OUTLINE}"/>`,
    `<rect x="9" y="15" width="2" height="2" fill="${palette.accent}"/>`,
    `<rect x="6" y="17" width="8" height="1" fill="${OUTLINE}"/>`,
    `<rect x="3" y="18" width="14" height="1" fill="${OUTLINE}"/>`,
    `<rect x="8" y="4" width="4" height="1" fill="${palette.accent}" opacity="0.55"/>`,
    `</svg>`,
  ].join('')

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
}
