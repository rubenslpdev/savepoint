import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useId, useRef, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { PixelButton } from './PixelButton'

export interface PixelModalProps {
  open: boolean
  onClose: () => void
  title: ReactNode
  children: ReactNode
  footer?: ReactNode
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

const SIZE_CLASSES = {
  sm: 'max-w-md',
  md: 'max-w-xl',
  lg: 'max-w-3xl',
}

export function PixelModal({
  open,
  onClose,
  title,
  children,
  footer,
  size = 'md',
  className = '',
}: PixelModalProps) {
  const titleId = useId()
  const dialogRef = useRef<HTMLDivElement>(null)
  const previousFocusRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (!open) return

    previousFocusRef.current = document.activeElement as HTMLElement | null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    dialogRef.current?.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
      previousFocusRef.current?.focus()
    }
  }, [open, onClose])

  if (typeof document === 'undefined') return null

  return createPortal(
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-pixel-outline/80 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15, ease: 'linear' }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose()
          }}
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            tabIndex={-1}
            className={[
              'flex max-h-[90dvh] w-full flex-col overflow-hidden rounded-2xl border border-line bg-surface-purple text-text-main shadow-pixel-lg outline-none',
              SIZE_CLASSES[size],
              className,
            ]
              .filter(Boolean)
              .join(' ')}
            initial={{ opacity: 0, scale: 0.92, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 8 }}
            transition={{ duration: 0.18, ease: [0.2, 0, 0, 1] }}
          >
            <header className="flex shrink-0 items-start justify-between gap-4 border-b border-line bg-bg-content px-4 py-3 sm:px-5">
              <h2
                id={titleId}
                className="font-pixel text-sm leading-relaxed tracking-wide text-accent-yellow sm:text-base"
              >
                {title}
              </h2>
              <PixelButton
                variant="secondary"
                size="sm"
                onClick={onClose}
                aria-label="Close modal"
                className="shrink-0 px-2 py-1.5"
              >
                X
              </PixelButton>
            </header>

            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-4 font-body text-base leading-relaxed sm:p-6">
              {children}
            </div>

            {footer ? (
              <footer className="flex shrink-0 flex-wrap items-center justify-end gap-3 border-t border-line bg-bg-main px-4 py-3 sm:px-5">
                {footer}
              </footer>
            ) : null}
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  )
}
