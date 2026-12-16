import { Trophy } from 'pixelarticons/react'
import type { Game } from '../../types/game'
import { getCoverFallbackHandler } from '../../utils/pixelArt'
import { playClick } from '../../utils/sound'
import { PixelBadge } from '../ui'
import { PixelHeartRating } from './PixelHeartRating'

export interface GameCardProps {
  game: Game
  onSelect: (game: Game) => void
}

export function GameCard({ game, onSelect }: GameCardProps) {
  const handleSelect = () => {
    playClick()
    onSelect(game)
  }

  return (
    <button
      type="button"
      onClick={handleSelect}
      aria-label={`Open details for ${game.title}`}
      className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-xl border border-line bg-surface-purple text-left shadow-pixel transition-all duration-200 hover:-translate-y-0.5 hover:border-line-strong hover:shadow-pixel-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-yellow"
    >
      <span className="relative block aspect-[2/3] w-full overflow-hidden border-b border-line bg-bg-main">
        <img
          src={game.coverUrl}
          alt={`${game.title} cover art`}
          loading="lazy"
          onError={getCoverFallbackHandler(game.title)}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
        {game.completed100Percent ? (
          <PixelBadge
            variant="yellow"
            size="sm"
            className="absolute right-2 top-2"
          >
            <Trophy className="h-3 w-3" aria-hidden="true" />
            100%
          </PixelBadge>
        ) : null}
        <span className="absolute left-2 top-2 rounded-md border border-line bg-bg-main/90 px-1.5 py-1 font-pixel text-[10px] uppercase leading-none text-text-main">
          {game.platform}
        </span>
      </span>

      <span className="flex flex-1 flex-col gap-2.5 p-3.5">
        <span className="line-clamp-2 min-h-[2.5rem] font-pixel text-[12px] leading-relaxed text-accent-yellow">
          {game.title}
        </span>

        <span className="flex flex-wrap gap-1.5">
          {game.genres.slice(0, 2).map((genre) => (
            <PixelBadge key={genre} variant="purple" size="sm">
              {genre}
            </PixelBadge>
          ))}
          {game.genres.length > 2 ? (
            <PixelBadge variant="gray" size="sm">
              +{game.genres.length - 2}
            </PixelBadge>
          ) : null}
        </span>

        <span className="mt-auto flex items-center justify-between gap-2 border-t border-line pt-2.5">
          <PixelHeartRating rating={game.rating} />
          <span className="font-body text-[12px] leading-none text-text-dim">
            {game.hoursPlayed}h
          </span>
        </span>
      </span>
    </button>
  )
}
