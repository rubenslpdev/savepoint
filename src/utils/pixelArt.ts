import type { SyntheticEvent } from 'react'

const OUTLINE = '#141a22'
const TEXT_MAIN = '#bac9ce'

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
    sky: '#283c43',
    far: '#446668',
    near: '#535262',
    accent: '#fec736',
    highlight: '#9edd46',
    plate: '#446668',
  },
  {
    sky: '#2b2b3f',
    far: '#535262',
    near: '#393d43',
    accent: '#fc9979',
    highlight: '#fec736',
    plate: '#535262',
  },
  {
    sky: '#1f343b',
    far: '#446668',
    near: '#2e454d',
    accent: '#9edd46',
    highlight: '#bac9ce',
    plate: '#283c43',
  },
  {
    sky: '#3a2f45',
    far: '#535262',
    near: '#283c43',
    accent: '#fec736',
    highlight: '#fc9979',
    plate: '#393d43',
  },
  {
    sky: '#243b42',
    far: '#749493',
    near: '#446668',
    accent: '#ea676d',
    highlight: '#fec736',
    plate: '#446668',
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
    background: '#446668',
    skin: '#fc9979',
    hair: '#393d43',
    shirt: '#fec736',
    accent: '#9edd46',
  },
  {
    background: '#535262',
    skin: '#f2b58f',
    hair: '#ecc333',
    shirt: '#ea676d',
    accent: '#bac9ce',
  },
  {
    background: '#2e454d',
    skin: '#d9936c',
    hair: '#141a22',
    shirt: '#9edd46',
    accent: '#fc9979',
  },
  {
    background: '#446668',
    skin: '#f6c6a4',
    hair: '#ea676d',
    shirt: '#749493',
    accent: '#fec736',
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
  const label = escapeXml(truncateLabel(title, 15))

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
    `<text x="60" y="138" text-anchor="middle" font-family="monospace" font-size="9" font-weight="bold" fill="${palette.accent}">${label}</text>`,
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

/** Deterministic 16x16 pixel-art avatar returned as an SVG data URI. */
export function getPlayerAvatarDataUri(seed: string): string {
  const hash = hashString(seed)
  const palette = AVATAR_PALETTES[hash % AVATAR_PALETTES.length]
  const hasHeadband = (hash & 1) === 0
  const hasShades = (hash & 2) === 0

  const forehead = hasHeadband
    ? `<rect x="4" y="5" width="8" height="1" fill="${palette.accent}"/>`
    : ''
  const eyes = hasShades
    ? `<rect x="4" y="6" width="8" height="1" fill="${OUTLINE}"/>`
    : [
        `<rect x="6" y="6" width="1" height="1" fill="${OUTLINE}"/>`,
        `<rect x="9" y="6" width="1" height="1" fill="${OUTLINE}"/>`,
      ].join('')

  const svg = [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges">`,
    `<rect width="16" height="16" fill="${OUTLINE}"/>`,
    `<rect x="1" y="1" width="14" height="14" fill="${palette.background}"/>`,
    `<rect x="2" y="11" width="2" height="2" fill="${palette.accent}"/>`,
    `<rect x="12" y="11" width="2" height="2" fill="${palette.accent}"/>`,
    `<rect x="5" y="2" width="6" height="1" fill="${palette.hair}"/>`,
    `<rect x="4" y="3" width="8" height="2" fill="${palette.hair}"/>`,
    `<rect x="4" y="5" width="8" height="1" fill="${palette.hair}"/>`,
    `${forehead}`,
    `<rect x="5" y="5" width="6" height="4" fill="${palette.skin}"/>`,
    `<rect x="4" y="6" width="1" height="3" fill="${palette.hair}"/>`,
    `<rect x="11" y="6" width="1" height="3" fill="${palette.hair}"/>`,
    `${eyes}`,
    `<rect x="7" y="8" width="2" height="1" fill="${palette.hair}"/>`,
    `<rect x="4" y="10" width="8" height="4" fill="${palette.shirt}"/>`,
    `<rect x="3" y="10" width="1" height="3" fill="${palette.shirt}"/>`,
    `<rect x="12" y="10" width="1" height="3" fill="${palette.shirt}"/>`,
    `<rect x="7" y="11" width="2" height="2" fill="${palette.accent}"/>`,
    `<rect x="5" y="13" width="2" height="1" fill="${palette.skin}"/>`,
    `<rect x="9" y="13" width="2" height="1" fill="${palette.skin}"/>`,
    `<rect x="5" y="14" width="6" height="1" fill="${OUTLINE}"/>`,
    `</svg>`,
  ].join('')

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
}
