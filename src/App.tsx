import { useState } from 'react'
import logo from './assets/imgs/logo.png'
import {
  PixelBadge,
  PixelButton,
  PixelCard,
  PixelModal,
} from './components/ui'

const PALETTE = [
  { name: 'Main BG', hex: '#283c43', className: 'bg-bg-main' },
  { name: 'Content BG', hex: '#446668', className: 'bg-bg-content' },
  { name: 'Grid', hex: '#2e454d', className: 'bg-bg-grid' },
  { name: 'Purple', hex: '#535262', className: 'bg-surface-purple' },
  { name: 'Light Teal', hex: '#749493', className: 'bg-surface-light' },
  { name: 'Logo Yellow', hex: '#ecc333', className: 'bg-logo-yellow' },
  { name: 'Accent Yellow', hex: '#fec736', className: 'bg-accent-yellow' },
  { name: 'Green', hex: '#9edd46', className: 'bg-accent-green' },
  { name: 'Crimson', hex: '#ea676d', className: 'bg-accent-red' },
  { name: 'Coral', hex: '#fc9979', className: 'bg-accent-coral' },
  { name: 'Outline', hex: '#141a22', className: 'bg-pixel-outline' },
]

const BUTTON_VARIANTS = [
  { label: 'Primary', variant: 'primary' as const },
  { label: 'Secondary', variant: 'secondary' as const },
  { label: 'Success', variant: 'success' as const },
  { label: 'Danger', variant: 'danger' as const },
  { label: 'Ghost', variant: 'ghost' as const },
]

function App() {
  const [modalOpen, setModalOpen] = useState(false)

  return (
    <div className="min-h-screen bg-pixel-grid px-4 py-8 text-text-main sm:px-6 lg:px-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6">
        <header className="flex flex-col gap-5">
          <img
            src={logo}
            alt="Save Point logo"
            className="pixelated h-auto w-full max-w-[360px]"
          />
          <div className="flex flex-col gap-2">
            <h1 className="font-pixel text-lg leading-relaxed text-accent-yellow sm:text-2xl">
              Step 2: Design System
            </h1>
            <p className="max-w-2xl font-body text-sm leading-relaxed text-text-main sm:text-base">
              A 16-bit SNES / Mega Drive foundation: pixel fonts, RPG palette tokens,
              hard shadows, sharp corners, and stepped animation utilities.
            </p>
          </div>
        </header>

        <div className="grid gap-6 lg:grid-cols-2">
          <PixelCard variant="purple" padding="lg">
            <h2 className="font-pixel text-xs text-accent-yellow sm:text-sm">
              Typography
            </h2>
            <div className="mt-4 space-y-4">
              <div>
                <p className="font-pixel text-base leading-relaxed text-accent-yellow">
                  Press Start 2P
                </p>
                <p className="mt-1 font-body text-xs text-text-dim">
                  Headings, counters, badges, buttons
                </p>
              </div>
              <div>
                <p className="font-display text-xl text-accent-green">
                  Silkscreen 16-bit
                </p>
                <p className="mt-1 font-body text-xs text-text-dim">
                  Display headings and UI labels
                </p>
              </div>
              <div>
                <p className="font-body text-sm leading-relaxed text-text-main">
                  The quick brown fox jumps over the lazy pixel. Body copy stays
                  readable in JetBrains Mono / Space Mono for reviews and chart labels.
                </p>
              </div>
            </div>
          </PixelCard>

          <PixelCard variant="teal" padding="lg">
            <h2 className="font-pixel text-xs text-accent-yellow sm:text-sm">
              Buttons & Badges
            </h2>
            <div className="mt-4 flex flex-wrap gap-3">
              {BUTTON_VARIANTS.map(({ label, variant }) => (
                <PixelButton
                  key={variant}
                  variant={variant}
                  onClick={() => setModalOpen(true)}
                >
                  {label}
                </PixelButton>
              ))}
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <PixelBadge variant="yellow">Yellow</PixelBadge>
              <PixelBadge variant="green">Green</PixelBadge>
              <PixelBadge variant="red">Crimson</PixelBadge>
              <PixelBadge variant="coral">Coral</PixelBadge>
              <PixelBadge variant="teal">Teal</PixelBadge>
              <PixelBadge variant="purple">Purple</PixelBadge>
              <PixelBadge variant="gray" locked>
                Locked
              </PixelBadge>
            </div>
            <div className="mt-5 flex items-center gap-3">
              <span className="animate-pixel-bob text-2xl text-accent-yellow" aria-hidden="true">
                ★
              </span>
              <span className="font-body text-xs text-text-dim">
                Stepped animation · <code>steps(4)</code>
              </span>
              <span
                className="animate-pixel-blink inline-block h-3 w-3 bg-accent-green"
                aria-hidden="true"
              />
            </div>
          </PixelCard>
        </div>

        <PixelCard variant="dark" padding="lg">
          <h2 className="font-pixel text-xs text-accent-yellow sm:text-sm">
            16-Bit Palette
          </h2>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {PALETTE.map((color) => (
              <div
                key={color.name}
                className="rounded-none border-2 border-pixel-outline bg-surface-purple p-2 shadow-pixel-sm"
              >
                <div
                  className={`h-10 w-full rounded-none border-2 border-pixel-outline ${color.className}`}
                />
                <p className="mt-2 font-pixel text-[8px] leading-relaxed text-text-main">
                  {color.name}
                </p>
                <p className="font-body text-[10px] text-text-dim">{color.hex}</p>
              </div>
            ))}
          </div>
        </PixelCard>

        <div className="flex flex-wrap items-center gap-3">
          <PixelButton size="lg" onClick={() => setModalOpen(true)}>
            Open Pixel Modal
          </PixelButton>
          <span className="font-body text-xs text-text-dim">
            Click to test Escape, backdrop click, and the tactile press interaction.
          </span>
        </div>
      </div>

      <PixelModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Pixel Modal Ready"
        footer={
          <>
            <PixelButton variant="secondary" onClick={() => setModalOpen(false)}>
              Cancel
            </PixelButton>
            <PixelButton onClick={() => setModalOpen(false)}>Confirm</PixelButton>
          </>
        }
      >
        <p>
          This reusable modal primitive supports Escape, backdrop click, focus
          handling, scroll locking, and stepped pixel framing.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <PixelBadge variant="green">Accessible</PixelBadge>
          <PixelBadge variant="yellow">Reusable</PixelBadge>
          <PixelBadge variant="coral">16-Bit</PixelBadge>
        </div>
      </PixelModal>
    </div>
  )
}

export default App
