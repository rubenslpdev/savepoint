import { Search, Trophy } from 'pixelarticons/react'
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
} from 'react'
import { PRESET_GAMES, searchGameCatalog } from '../../data/mockGames'
import {
  HEART_RATING_VALUES,
  PLATFORMS,
  type Game,
  type GameCatalogEntry,
  type HeartRating,
  type Platform,
} from '../../types/game'
import { cx } from '../../utils/cx'
import { XP_RULES } from '../../utils/gamification'
import { playSelect } from '../../utils/sound'
import {
  CoverImage,
  FIELD_CONTROL_CLASSES,
  FIELD_ERROR_CLASSES,
  FIELD_LABEL_CLASSES,
  PixelBadge,
  PixelButton,
  PixelHeart,
  PixelModal,
  PixelSelect,
  PixelToggle,
} from '../ui'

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
const SEARCH_RESULT_LIMIT = 5
const MAX_REVIEW_LENGTH = 500

const LOADING_DOTS = [
  { colorClass: 'bg-accent-yellow', delayMs: 0 },
  { colorClass: 'bg-accent-green', delayMs: 160 },
  { colorClass: 'bg-logo-yellow', delayMs: 320 },
] as const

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

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null
  return (
    <p id={id} role="alert" className={FIELD_ERROR_CLASSES}>
      {message}
    </p>
  )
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

  const clearLoadTimer = () => {
    if (loadTimerRef.current !== null) {
      window.clearTimeout(loadTimerRef.current)
      loadTimerRef.current = null
    }
  }

  useEffect(() => {
    if (!open) clearLoadTimer()
  }, [open])

  useEffect(() => clearLoadTimer, [])

  const matches = useMemo(() => {
    if (!query.trim()) return []
    return searchGameCatalog(query).slice(0, SEARCH_RESULT_LIMIT)
  }, [query])

  const showMatches =
    !isEditing &&
    !loading &&
    query.trim() !== '' &&
    (!metadata ||
      metadata.title.toLowerCase() !== query.trim().toLowerCase())

  const startCartridgeLoad = (entry: GameCatalogEntry) => {
    clearLoadTimer()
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
              <label htmlFor="add-game-search" className={FIELD_LABEL_CLASSES}>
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
                  className={`${FIELD_CONTROL_CLASSES} pl-9`}
                />
              </div>
              <FieldError id="add-game-title-error" message={errors.title} />
            </div>

            <div>
              <p className={FIELD_LABEL_CLASSES}>Quick Picks</p>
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
              <span aria-hidden="true" className="flex items-center gap-1.5">
                {LOADING_DOTS.map((dot) => (
                  <span
                    key={dot.colorClass}
                    className={cx(
                      'animate-pixel-blink inline-block h-3 w-3 rounded-sm',
                      dot.colorClass,
                    )}
                    style={
                      dot.delayMs
                        ? { animationDelay: `${dot.delayMs}ms` }
                        : undefined
                    }
                  />
                ))}
              </span>
              <p className="font-pixel text-[12px] uppercase leading-relaxed text-accent-yellow">
                Searching cartridge...
              </p>
            </div>
          ) : metadata ? (
            <div className="flex gap-3">
              <div className="aspect-[2/3] w-20 shrink-0 overflow-hidden rounded-md border border-line bg-surface-dark sm:w-24">
                <CoverImage title={metadata.title} src={metadata.coverUrl} />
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
                    <PixelBadge key={genre} variant="gold" size="sm">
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
            <label htmlFor="add-game-hours" className={FIELD_LABEL_CLASSES}>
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
              className={FIELD_CONTROL_CLASSES}
            />
            <FieldError id="add-game-hours-error" message={errors.hours} />
          </div>

          <PixelSelect
            id="add-game-platform"
            label="Platform"
            value={platform}
            options={PLATFORMS}
            disabled={loading}
            onChange={(event) => {
              playSelect()
              setPlatform(event.target.value as Platform)
            }}
          />
        </div>

        <div>
          <p className={FIELD_LABEL_CLASSES}>Heart Rating</p>
          <div
            role="radiogroup"
            aria-label="Heart rating"
            className="flex flex-wrap items-center gap-2"
          >
            {HEART_RATING_VALUES.map((value) => {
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
                  className={cx(
                    'flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border transition-colors disabled:cursor-wait disabled:opacity-60',
                    isSelected
                      ? 'border-accent-yellow bg-accent-yellow/15'
                      : 'border-line bg-bg-main hover:border-line-strong',
                  )}
                >
                  <PixelHeart
                    filled={value <= rating}
                    className={cx(
                      'h-5 w-5',
                      value <= rating ? 'text-accent-red' : 'text-line-strong',
                    )}
                  />
                </button>
              )
            })}
            <span className="ml-1 font-pixel text-[12px] leading-none text-text-main">
              {rating} / {HEART_RATING_VALUES.length}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <PixelToggle
            checked={completed100Percent}
            disabled={loading}
            onToggle={() => {
              playSelect()
              setCompleted100Percent((previous) => !previous)
            }}
          >
            <Trophy className="h-4 w-4 shrink-0" aria-hidden="true" />
            100% / Achievement
          </PixelToggle>
          <span className="font-body text-[12px] leading-relaxed text-text-dim">
            Unlocks +{XP_RULES.completion100Bonus} completion XP
          </span>
        </div>

        <div>
          <label htmlFor="add-game-review" className={FIELD_LABEL_CLASSES}>
            Personal Review / Notes{' '}
            <span className="text-text-dim/70">(optional)</span>
          </label>
          <textarea
            id="add-game-review"
            rows={3}
            maxLength={MAX_REVIEW_LENGTH}
            value={review}
            onChange={(event) => setReview(event.target.value)}
            disabled={loading}
            placeholder="What made this game memorable?"
            className={`${FIELD_CONTROL_CLASSES} resize-y`}
          />
          <p className="mt-1 text-right font-body text-[12px] leading-none text-text-dim">
            {review.length}/{MAX_REVIEW_LENGTH}
          </p>
        </div>
      </form>
    </PixelModal>
  )
}
