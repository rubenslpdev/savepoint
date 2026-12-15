import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Close, Gamepad, Sparkles } from 'pixelarticons/react'
import { useEffect, useRef } from 'react'
import { playClick, playLevelUp, playSuccess } from '../../utils/sound'
import { PixelButton } from '../ui'

export interface AddGameNotification {
  id: string
  gameTitle: string
  xpEarned: number
  previousLevel: number
  newLevel: number
  newRankTitle: string
  levelUp: boolean
}

export interface LevelUpToastProps {
  notification: AddGameNotification | null
  onDismiss: () => void
}

const CONFETTI_COLORS = [
  '#fec736',
  '#9edd46',
  '#ea676d',
  '#fc9979',
  '#749493',
  '#ecc333',
]

const CONFETTI_PIECES = Array.from({ length: 44 }, (_, index) => {
  const size = 6 + ((index * 17) % 3) * 2
  return {
    id: index,
    left: (index * 23 + 7) % 100,
    delay: ((index * 13) % 10) / 12,
    duration: 2.4 + ((index * 29) % 17) / 10,
    drift: (index % 2 === 0 ? 1 : -1) * (20 + ((index * 11) % 60)),
    rotate: (index * 47) % 360,
    spins: index % 2 === 0 ? 2 : -2,
    width: size,
    height: index % 3 === 0 ? size * 2 : size,
    color: CONFETTI_COLORS[index % CONFETTI_COLORS.length],
  }
})

export function LevelUpToast({
  notification,
  onDismiss,
}: LevelUpToastProps) {
  const prefersReducedMotion = useReducedMotion()
  const playedNotificationId = useRef<string | null>(null)

  useEffect(() => {
    if (!notification) return
    if (playedNotificationId.current === notification.id) return
    playedNotificationId.current = notification.id

    if (notification.levelUp) {
      playLevelUp()
    } else {
      playSuccess()
    }
  }, [notification])

  useEffect(() => {
    if (!notification) return
    const timeout = window.setTimeout(
      onDismiss,
      notification.levelUp ? 6500 : 3800,
    )
    return () => window.clearTimeout(timeout)
  }, [notification, onDismiss])

  useEffect(() => {
    if (!notification) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onDismiss()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [notification, onDismiss])

  return (
    <AnimatePresence>
      {notification ? (
        notification.levelUp ? (
          <motion.div
            key={`level-up-${notification.id}`}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-pixel-outline/80 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15, ease: 'linear' }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) onDismiss()
            }}
          >
            {!prefersReducedMotion ? (
              <div
                aria-hidden="true"
                className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
              >
                {CONFETTI_PIECES.map((piece) => (
                  <motion.span
                    key={piece.id}
                    className="absolute top-0 block"
                    style={{
                      left: `${piece.left}%`,
                      width: piece.width,
                      height: piece.height,
                      backgroundColor: piece.color,
                      border: '1px solid #141a22',
                    }}
                    initial={{
                      y: '-15vh',
                      x: 0,
                      rotate: piece.rotate,
                      opacity: 1,
                    }}
                    animate={{
                      y: '110vh',
                      x: piece.drift,
                      rotate: piece.rotate + piece.spins * 360,
                      opacity: [1, 1, 0],
                    }}
                    transition={{
                      duration: piece.duration,
                      delay: piece.delay,
                      repeat: Infinity,
                      repeatDelay: 0.25,
                      ease: 'linear',
                    }}
                  />
                ))}
              </div>
            ) : null}

            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="level-up-title"
              className="relative z-10 max-h-[90dvh] w-full max-w-md overflow-y-auto overscroll-contain border-4 border-pixel-outline bg-surface-purple p-5 text-center shadow-pixel-lg sm:p-7"
              initial={{ opacity: 0, scale: 0.82, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 10 }}
              transition={{ duration: 0.2, ease: [0.2, 0, 0, 1] }}
            >
              <p className="font-pixel text-[8px] uppercase leading-relaxed text-accent-green sm:text-[9px]">
                Quest Complete
              </p>
              <h2
                id="level-up-title"
                className="animate-pixel-bob mt-3 font-pixel text-xl leading-relaxed text-accent-yellow sm:text-2xl"
              >
                LEVEL UP!
              </h2>
              <div className="mt-4 border-2 border-pixel-outline bg-bg-main px-3 py-3 shadow-pixel-sm">
                <p className="font-pixel text-[10px] uppercase leading-relaxed text-text-main sm:text-xs">
                  LVL {notification.previousLevel} → LVL {notification.newLevel}
                </p>
                <p className="mt-2 font-pixel text-[9px] uppercase leading-relaxed text-accent-coral sm:text-[10px]">
                  {notification.newRankTitle}
                </p>
              </div>
              <div className="mt-4 flex items-center justify-center gap-2 border-2 border-pixel-outline bg-bg-content px-3 py-3 font-body text-xs text-text-main">
                <Gamepad className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="min-w-0 break-words text-left">
                  {notification.gameTitle}
                </span>
              </div>
              <p className="mt-3 font-pixel text-[10px] uppercase leading-relaxed text-accent-green sm:text-xs">
                +{notification.xpEarned.toLocaleString()} XP
              </p>
              <PixelButton
                variant="primary"
                className="mt-5"
                autoFocus
                onClick={() => {
                  playClick()
                  onDismiss()
                }}
              >
                Continue
              </PixelButton>
            </motion.div>
          </motion.div>
        ) : (
          <motion.div
            key={`xp-toast-${notification.id}`}
            role="status"
            aria-live="polite"
            className="fixed bottom-4 right-4 z-[70] w-[calc(100%-2rem)] max-w-sm border-4 border-pixel-outline bg-bg-main p-3 shadow-pixel-lg sm:bottom-6 sm:right-6"
            initial={{ opacity: 0, x: 28, y: 12 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            exit={{ opacity: 0, x: 28, y: 12 }}
            transition={{ duration: 0.2, ease: [0.2, 0, 0, 1] }}
          >
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center border-2 border-pixel-outline bg-accent-yellow text-pixel-outline shadow-pixel-sm">
                <Sparkles className="h-6 w-6" aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-pixel text-[8px] uppercase leading-relaxed text-accent-yellow sm:text-[9px]">
                  Game Saved!
                </p>
                <p className="mt-1 break-words font-body text-xs leading-relaxed text-text-main">
                  {notification.gameTitle}
                </p>
                <p className="mt-1.5 font-pixel text-[9px] uppercase leading-relaxed text-accent-green">
                  +{notification.xpEarned.toLocaleString()} XP
                </p>
                <p className="mt-1 font-body text-[10px] leading-relaxed text-text-dim">
                  LVL {notification.newLevel} · {notification.newRankTitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  playClick()
                  onDismiss()
                }}
                aria-label="Dismiss XP notification"
                className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center border-2 border-pixel-outline bg-surface-purple text-text-main shadow-pixel-sm hover:bg-accent-coral hover:text-pixel-outline active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
              >
                <Close className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        )
      ) : null}
    </AnimatePresence>
  )
}
