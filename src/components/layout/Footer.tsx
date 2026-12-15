import { Volume, VolumeX } from 'pixelarticons/react'
import icon from '../../assets/imgs/icon.png'
import { PixelButton } from '../ui'

export interface FooterProps {
  sfxEnabled: boolean
  onToggleSfx: () => void
}

export function Footer({ sfxEnabled, onToggleSfx }: FooterProps) {
  return (
    <footer className="border-t border-line bg-bg-main">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-5 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line bg-bg-content text-logo-yellow">
            <img
              src={icon}
              alt=""
              aria-hidden="true"
              className="pixelated h-6 w-6 object-contain"
            />
          </span>
          <div>
            <p className="font-pixel text-[9px] uppercase leading-relaxed tracking-wide text-accent-yellow">
              Save Point
            </p>
            <p className="mt-1 font-body text-[10px] leading-relaxed text-text-dim">
              16-bit game completion tracker · Interactive portfolio prototype
            </p>
          </div>
        </div>

        <PixelButton
          variant={sfxEnabled ? 'success' : 'secondary'}
          size="sm"
          onClick={onToggleSfx}
          aria-pressed={sfxEnabled}
          aria-label={`Sound effects: ${sfxEnabled ? 'on' : 'off'}`}
          title={sfxEnabled ? 'Mute 16-bit sound effects' : 'Enable 16-bit sound effects'}
        >
          {sfxEnabled ? (
            <Volume className="h-4 w-4 shrink-0" aria-hidden="true" />
          ) : (
            <VolumeX className="h-4 w-4 shrink-0" aria-hidden="true" />
          )}
          SFX: {sfxEnabled ? 'On' : 'Off'}
        </PixelButton>
      </div>
    </footer>
  )
}
