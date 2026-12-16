import { Search, Trophy } from 'pixelarticons/react'
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
} from 'react'
import {
  PRESET_GAMES,
  searchGameCatalog,
} from '../../data/mockGames'
import {
  PLATFORMS,
  type Game,
  type GameCatalogEntry,
  type HeartRating,
  type Platform,
} from '../../types/game'
import { getCoverFallbackHandler } from '../../utils/pixelArt'
import { playSelect } from '../../utils/sound'
import { PixelBadge, PixelButton, PixelHeart, PixelModal } from '../ui'

export interface AddGameModalProps {
  open: boolean
  onClose: () => void
  onSubmit: (game: Game) => void
  /** When provided, the modal edits this game instead of adding a new one. */
  initialGame?: Game | null
}

interface FormErrors {
  title?: string
  hours?: string
}

const FORM_ID = 'add-game-form'
const CARTRIDGE_LOAD_MS = 600

const CONTROL_CLASSES =
  'w-full rounded-lg border border-line bg-bg-main px-3 py-2.5 font-body text-sm text-text-main placeholder:text-text-dim/70 focus-visible:border-accent-yellow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-yellow disabled:cursor-wait disabled:opacity-60'

const LABEL_CLASSES =
  'mb-1.5 block font-pixel text-[11px] uppercase leading-none tracking-wide text-text-dim'

function getTodayIsoDate(): string {
  const now = new Date()
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function createGameId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID()
  }
  return `game-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
}

function gameToCatalogEntry(game: Game): GameCatalogEntry {
  return {
    id: game.id,
    title: game.title,
    coverUrl: game.coverUrl,
    developer: game.developer,
    releaseYear: game.releaseYear,
    genres: [...game.genres],
    defaultPlatform: game.platform,
    isPreset: false,
  }
}

export function AddGameModal({
  open,
  onClose,
  onSubmit,
  initialGame = null,
}: AddGameModalProps) {
  const isEditing = initialGame !== null
  const [query, setQuery] = useState(initialGame?.title ?? '')
  const [metadata, setMetadata] = useState<GameCatalogEntry | null>(
    initialGame ? gameToCatalogEntry(initialGame) : null,
  )
  const [loading, setLoading] = useState(false)
  const [hoursPlayed, setHoursPlayed] = useState(
    initialGame ? String(initialGame.hoursPlayed) : '',
  )
  const [platform, setPlatform] = useState<Platform>(
    initialGame?.platform ?? 'PC',
  )
  const [rating, setRating] = useState<HeartRating>(initialGame?.rating ?? 4)
  const [completed100Percent, setCompleted100Percent] = useState(
    initialGame?.completed100Percent ?? false,
  )
  const [review, setReview] = useState(initialGame?.review ?? '')
  const [errors, setErrors] = useState<FormErrors>({})
  const loadTimerRef = useRef<number | null>(null)

  useEffect(() => {
    if (!open && loadTimerRef.current !== null) {
      window.clearTimeout(loadTimerRef.current)
      loadTimerRef.current = null
    }
  }, [open])

  useEffect(() => {
    return () => {
      if (loadTimerRef.current !== null) {
        window.clearTimeout(loadTimerRef.current)
      }
    }
  }, [])

  const matches = useMemo(() => {
    if (!query.trim()) return []
    return searchGameCatalog(query).slice(0, 5)
  }, [query])

  const showMatches =
    !isEditing &&
    !loading &&
    query.trim() !== '' &&
    (!metadata ||
      metadata.title.toLowerCase() !== query.trim().toLowerCase())

  const startCartridgeLoad = (entry: GameCatalogEntry) => {
    if (loadTimerRef.current !== null) {
      window.clearTimeout(loadTimerRef.current)
    }

    playSelect()
    setQuery(entry.title)
    setMetadata(null)
    setLoading(true)
    setErrors({})

    loadTimerRef.current = window.setTimeout(() => {
      loadTimerRef.current = null
      setMetadata(entry)
      setPlatform(entry.defaultPlatform)
      setHoursPlayed('')
      setRating(4)
      setCompleted100Percent(false)
      setReview('')
      setLoading(false)
    }, CARTRIDGE_LOAD_MS)
  }

  const handleQueryChange = (value: string) => {
    setQuery(value)
    setErrors((previous) => ({ ...previous, title: undefined }))
    if (
      metadata &&
      value.trim().toLowerCase() !== metadata.title.toLowerCase()
    ) {
      setMetadata(null)
    }
  }

  const handleSearchKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key !== 'Enter') return
    event.preventDefault()
    if (loading) return
    if (matches.length > 0) {
      startCartridgeLoad(matches[0])
    } else if (query.trim()) {
      setErrors((previous) => ({
        ...previous,
        title: `No cartridge found for "${query.trim()}". Try a preset or another title.`,
      }))
    }
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (loading) return

    const nextErrors: FormErrors = {}
    const trimmedQuery = query.trim()

    if (!trimmedQuery) {
      nextErrors.title =
        'Game title is required. Search the catalog or choose a preset cartridge.'
    } else if (!metadata) {
      nextErrors.title = 'Select a matching game from the cartridge results.'
    }

    const parsedHours = Number(hoursPlayed)
    if (
      hoursPlayed.trim() === '' ||
      !Number.isFinite(parsedHours) ||
      parsedHours <= 0 ||
      parsedHours > 9999
    ) {
      nextErrors.hours = 'Hours played must be a number greater than 0.'
    }

    if (Object.keys(nextErrors).length > 0 || !metadata) {
      setErrors(nextErrors)
      return
    }

    const game: Game = {
      id: initialGame?.id ?? createGameId(),
      title: metadata.title,
      coverUrl: metadata.coverUrl,
      developer: metadata.developer,
      releaseYear: metadata.releaseYear,
      genres: [...metadata.genres],
      platform,
      hoursPlayed: parsedHours,
      rating,
      completed100Percent,
      completionDate: initialGame?.completionDate ?? getTodayIsoDate(),
    }
    const reviewText = review.trim()
    if (reviewText) game.review = reviewText

    onSubmit(game)
  }

  return (
    <PixelModal
      open={open}
      onClose={onClose}
      title={isEditing ? 'Edit Completed Game' : 'Add Completed Game'}
      size="md"
      footer={
        <>
          <PixelButton variant="secondary" onClick={onClose}>
            Cancel
          </PixelButton>
          <PixelButton
            variant="primary"
            type="submit"
            form={FORM_ID}
            disabled={loading}
          >
            {loading ? 'Searching...' : isEditing ? 'Save Changes' : 'Add Game'}
          </PixelButton>
        </>
      }
    >
      <form
        id={FORM_ID}
        onSubmit={handleSubmit}
        noValidate
        className="flex flex-col gap-4"
      >
        {!isEditing ? (
          <>
            <div>
              <label htmlFor="add-game-search" className={LABEL_CLASSES}>
                Search Game Catalog
              </label>
              <div className="relative">
                <Search
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-dim"
                />
                <input
                  id="add-game-search"
                  type="search"
                  value={query}
                  onChange={(event) => handleQueryChange(event.target.value)}
                  onKeyDown={handleSearchKeyDown}
                  disabled={loading}
                  autoComplete="off"
                  placeholder="Search a title or developer..."
                  aria-invalid={Boolean(errors.title)}
                  aria-describedby={
                    errors.title ? 'add-game-title-error' : undefined
                  }
                  className={`${CONTROL_CLASSES} pl-9`}
                />
              </div>
              {errors.title ? (
                <p
                  id="add-game-title-error"
                  role="alert"
                  className="mt-1.5 font-body text-[12px] leading-relaxed text-accent-red"
                >
                  {errors.title}
                </p>
              ) : null}
            </div>

            <div>
              <p className={LABEL_CLASSES}>Quick Picks</p>
              <div className="flex flex-wrap gap-2">
                {PRESET_GAMES.map((entry) => (
                  <PixelButton
                    key={entry.id}
                    variant={metadata?.id === entry.id ? 'primary' : 'secondary'}
                    size="sm"
                    onClick={() => startCartridgeLoad(entry)}
                    disabled={loading}
                    className="px-2.5 py-2 text-[11px]"
                  >
                    {entry.title}
                  </PixelButton>
                ))}
              </div>
            </div>

            {showMatches ? (
              <ul
                aria-label="Cartridge search results"
                className="overflow-hidden rounded-lg border border-line bg-bg-main"
              >
                {matches.length > 0 ? (
                  matches.map((entry) => (
                    <li
                      key={entry.id}
                      className="border-b border-line last:border-b-0"
                    >
                      <button
                        type="button"
                        onClick={() => startCartridgeLoad(entry)}
                        className="flex w-full cursor-pointer items-center justify-between gap-3 px-3 py-2 text-left hover:bg-bg-content focus-visible:bg-bg-content"
                      >
                        <span className="min-w-0">
                          <span className="block truncate font-pixel text-[11px] uppercase leading-relaxed text-accent-yellow">
                            {entry.title}
                          </span>
                          <span className="mt-1 block truncate font-body text-[12px] leading-none text-text-dim">
                            {entry.developer} · {entry.releaseYear}
                          </span>
                        </span>
                        <span className="shrink-0 font-pixel text-[10px] uppercase leading-none text-accent-green">
                          Load
                        </span>
                      </button>
                    </li>
                  ))
                ) : (
                  <li>
                    <p
                      role="status"
                      className="px-3 py-2.5 font-body text-[12px] leading-relaxed text-text-dim"
                    >
                      No cartridge found for &quot;{query.trim()}&quot;. Try a
                      preset or another title.
                    </p>
                  </li>
                )}
              </ul>
            ) : null}
          </>
        ) : null}

        <div
          aria-live="polite"
          className="rounded-lg border border-line bg-bg-main/60 p-3"
        >
          {loading ? (
            <div className="flex items-center gap-3 py-5">
              <span
                aria-hidden="true"
                className="flex items-center gap-1.5"
              >
                <span className="animate-pixel-blink inline-block h-3 w-3 rounded-sm bg-accent-yellow" />
                <span
                  className="animate-pixel-blink inline-block h-3 w-3 rounded-sm bg-accent-green"
                  style={{ animationDelay: '160ms' }}
                />
                <span
                  className="animate-pixel-blink inline-block h-3 w-3 rounded-sm bg-accent-coral"
                  style={{ animationDelay: '320ms' }}
                />
              </span>
              <p className="font-pixel text-[12px] uppercase leading-relaxed text-accent-yellow sm:text-[12px]">
                Searching cartridge...
              </p>
            </div>
          ) : metadata ? (
            <div className="flex gap-3">
              <div className="aspect-[2/3] w-20 shrink-0 overflow-hidden rounded-md border border-line bg-surface-dark sm:w-24">
                <img
                  src={metadata.coverUrl}
                  alt={`${metadata.title} cover art`}
                  onError={getCoverFallbackHandler(metadata.title)}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-pixel text-[10px] uppercase leading-relaxed text-accent-green">
                  {isEditing ? 'Editing Entry' : 'Cartridge Loaded'}
                </p>
                <h3 className="mt-1 font-pixel text-[12px] leading-relaxed text-accent-yellow sm:text-sm">
                  {metadata.title}
                </h3>
                <dl className="mt-2 grid grid-cols-1 gap-1 font-body text-[12px] leading-relaxed text-text-main/85 min-[420px]:grid-cols-2">
                  <div>
                    <dt className="inline text-text-dim">Developer: </dt>
                    <dd className="inline">{metadata.developer}</dd>
                  </div>
                  <div>
                    <dt className="inline text-text-dim">Release: </dt>
                    <dd className="inline">{metadata.releaseYear}</dd>
                  </div>
                </dl>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {metadata.genres.map((genre) => (
                    <PixelBadge key={genre} variant="coral" size="sm">
                      {genre}
                    </PixelBadge>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <p className="py-2 text-center font-body text-[13px] leading-relaxed text-text-dim">
              Pick a preset chip or search the catalog to load cartridge
              metadata.
            </p>
          )}
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label htmlFor="add-game-hours" className={LABEL_CLASSES}>
              Hours Played <span className="text-accent-red">*</span>
            </label>
            <input
              id="add-game-hours"
              type="number"
              min="0.1"
              max="9999"
              step="0.5"
              inputMode="decimal"
              value={hoursPlayed}
              onChange={(event) => {
                setHoursPlayed(event.target.value)
                setErrors((previous) => ({ ...previous, hours: undefined }))
              }}
              disabled={loading}
              placeholder="e.g. 42.5"
              aria-invalid={Boolean(errors.hours)}
              aria-describedby={errors.hours ? 'add-game-hours-error' : undefined}
              className={CONTROL_CLASSES}
            />
            {errors.hours ? (
              <p
                id="add-game-hours-error"
                role="alert"
                className="mt-1.5 font-body text-[12px] leading-relaxed text-accent-red"
              >
                {errors.hours}
              </p>
            ) : null}
          </div>

          <div>
            <label htmlFor="add-game-platform" className={LABEL_CLASSES}>
              Platform
            </label>
            <div className="relative">
              <select
                id="add-game-platform"
                value={platform}
                onChange={(event) => {
                  playSelect()
                  setPlatform(event.target.value as Platform)
                }}
                disabled={loading}
                className={`${CONTROL_CLASSES} cursor-pointer appearance-none pr-9`}
              >
                {PLATFORMS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 font-pixel text-[11px] text-text-dim"
              >
                ▼
              </span>
            </div>
          </div>
        </div>

        <div>
          <p className={LABEL_CLASSES}>Heart Rating</p>
          <div
            role="radiogroup"
            aria-label="Heart rating"
            className="flex flex-wrap items-center gap-2"
          >
            {([1, 2, 3, 4, 5] as const).map((value) => {
              const isSelected = rating === value
              return (
                <button
                  key={value}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  aria-label={`${value} ${value === 1 ? 'heart' : 'hearts'}`}
                  onClick={() => {
                    playSelect()
                    setRating(value)
                  }}
                  disabled={loading}
                  className={[
                    'flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border transition-colors disabled:cursor-wait disabled:opacity-60',
                    isSelected
                      ? 'border-accent-yellow bg-accent-yellow/15'
                      : 'border-line bg-bg-main hover:border-line-strong',
                  ].join(' ')}
                >
                  <PixelHeart
                    filled={value <= rating}
                    className={[
                      'h-5 w-5',
                      value <= rating ? 'text-accent-red' : 'text-line-strong',
                    ].join(' ')}
                  />
                </button>
              )
            })}
            <span className="ml-1 font-pixel text-[12px] leading-none text-text-main">
              {rating} / 5
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            role="switch"
            aria-checked={completed100Percent}
            disabled={loading}
            onClick={() => {
              playSelect()
              setCompleted100Percent((previous) => !previous)
            }}
            className={[
              'inline-flex cursor-pointer items-center gap-2.5 rounded-lg border px-3 py-2 font-pixel text-[11px] uppercase leading-none tracking-wide transition-colors disabled:cursor-wait disabled:opacity-60 sm:text-[12px]',
              completed100Percent
                ? 'border-accent-yellow/60 bg-accent-yellow/10 text-text-main'
                : 'border-line bg-bg-main text-text-dim hover:text-text-main',
            ].join(' ')}
          >
            <span
              aria-hidden="true"
              className={[
                'relative h-4 w-7 shrink-0 rounded-full border transition-colors',
                completed100Percent
                  ? 'border-accent-yellow/60 bg-accent-yellow/30'
                  : 'border-line bg-surface-dark',
              ].join(' ')}
            >
              <span
                className={[
                  'absolute top-0.5 h-2.5 w-2.5 rounded-full transition-all duration-150',
                  completed100Percent
                    ? 'left-3.5 bg-accent-yellow'
                    : 'left-0.5 bg-text-dim',
                ].join(' ')}
              />
            </span>
            <Trophy className="h-4 w-4 shrink-0" aria-hidden="true" />
            100% / Achievement
          </button>
          <span className="font-body text-[12px] leading-relaxed text-text-dim">
            Unlocks +200 completion XP
          </span>
        </div>

        <div>
          <label htmlFor="add-game-review" className={LABEL_CLASSES}>
            Personal Review / Notes{' '}
            <span className="text-text-dim/70">(optional)</span>
          </label>
          <textarea
            id="add-game-review"
            rows={3}
            maxLength={500}
            value={review}
            onChange={(event) => setReview(event.target.value)}
            disabled={loading}
            placeholder="What made this game memorable?"
            className={`${CONTROL_CLASSES} resize-y`}
          />
          <p className="mt-1 text-right font-body text-[12px] leading-none text-text-dim">
            {review.length}/500
          </p>
        </div>
      </form>
    </PixelModal>
  )
}
