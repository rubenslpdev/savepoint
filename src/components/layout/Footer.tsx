import { ExternalLink, MessageText } from 'pixelarticons/react'
import icon from '../../assets/imgs/icon.png'
import { playClick } from '../../utils/sound'

const FEEDBACK_URL =
  'https://github.com/rubenslpdev/savepoint/issues/new?title=Save%20Point%20Feedback&labels=feedback'

export function Footer() {
  return (
    <footer className="border-t-4 border-pixel-outline bg-bg-main">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-5 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <img
            src={icon}
            alt=""
            className="pixelated h-8 w-8 shrink-0 border-2 border-pixel-outline bg-bg-content shadow-pixel-sm"
          />
          <div>
            <p className="font-pixel text-[9px] leading-relaxed text-accent-yellow">
              SAVE POINT
            </p>
            <p className="mt-1 font-body text-[10px] leading-relaxed text-text-dim">
              16-bit game completion tracker · Interactive portfolio prototype
            </p>
          </div>
        </div>

        <a
          href={FEEDBACK_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => playClick()}
          aria-label="Share feedback on GitHub (opens in a new tab)"
          className="pixel-press inline-flex items-center gap-2 rounded-none border-4 border-pixel-outline bg-surface-purple px-3 py-2.5 font-pixel text-[9px] uppercase leading-none tracking-wide text-text-main shadow-pixel-sm hover:bg-accent-coral hover:text-pixel-outline active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
        >
          <MessageText className="h-4 w-4 shrink-0" aria-hidden="true" />
          Share Feedback
          <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        </a>
      </div>
    </footer>
  )
}
