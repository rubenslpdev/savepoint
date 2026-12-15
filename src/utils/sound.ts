type AudioContextConstructor = typeof AudioContext

let sfxEnabled = false
let audioContext: AudioContext | null = null

/** Update the global SFX gate. When off, no AudioContext is created or resumed. */
export function setSfxEnabled(enabled: boolean): void {
  sfxEnabled = enabled

  if (!enabled && audioContext && audioContext.state === 'running') {
    void audioContext.suspend().catch(() => {
      // Ignore suspension failures in restricted browser contexts.
    })
  }
}

export function isSfxEnabled(): boolean {
  return sfxEnabled
}

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null

  const maybeWindow = window as Window & {
    webkitAudioContext?: AudioContextConstructor
  }
  const ContextConstructor = window.AudioContext ?? maybeWindow.webkitAudioContext
  if (!ContextConstructor) return null

  try {
    if (!audioContext) {
      audioContext = new ContextConstructor()
    }
    return audioContext
  } catch {
    return null
  }
}

async function getRunningContext(): Promise<AudioContext | null> {
  if (!sfxEnabled) return null

  const context = getAudioContext()
  if (!context) return null

  try {
    if (context.state === 'suspended') {
      await context.resume()
    }
  } catch {
    return null
  }

  return sfxEnabled ? context : null
}

interface ToneSpec {
  frequency: number
  /** Offset in seconds from the start of the sound effect. */
  delay: number
  duration: number
  type?: OscillatorType
  volume?: number
  /** Optional exponential pitch glide target. */
  slideTo?: number
}

function scheduleTone(
  context: AudioContext,
  {
    frequency,
    delay,
    duration,
    type = 'square',
    volume = 0.05,
    slideTo,
  }: ToneSpec,
): void {
  try {
    const start = context.currentTime + delay
    const end = start + duration
    const oscillator = context.createOscillator()
    const gain = context.createGain()

    oscillator.type = type
    oscillator.frequency.setValueAtTime(frequency, start)
    if (slideTo !== undefined) {
      oscillator.frequency.exponentialRampToValueAtTime(slideTo, end)
    }

    gain.gain.setValueAtTime(0.0001, start)
    gain.gain.exponentialRampToValueAtTime(volume, start + 0.008)
    gain.gain.exponentialRampToValueAtTime(0.0001, end)

    oscillator.connect(gain)
    gain.connect(context.destination)
    oscillator.start(start)
    oscillator.stop(end + 0.02)
  } catch {
    // Never let audio scheduling break an interaction.
  }
}

function playTones(tones: readonly ToneSpec[]): void {
  if (!sfxEnabled) return

  void getRunningContext()
    .then((context) => {
      if (!context || !sfxEnabled) return
      for (const tone of tones) {
        scheduleTone(context, tone)
      }
    })
    .catch(() => {
      // Swallow audio errors so UI interactions always stay silent-safe.
    })
}

/** Short menu click / button press blip. */
export function playClick(): void {
  playTones([
    {
      frequency: 740,
      slideTo: 560,
      delay: 0,
      duration: 0.06,
      type: 'square',
      volume: 0.045,
    },
  ])
}

/** Two-step chip / filter selection chirp. */
export function playSelect(): void {
  playTones([
    { frequency: 660, delay: 0, duration: 0.055, type: 'square', volume: 0.04 },
    { frequency: 990, delay: 0.05, duration: 0.075, type: 'square', volume: 0.04 },
  ])
}

/** Ascending confirmation triad for game added / action confirmed. */
export function playSuccess(): void {
  playTones([
    { frequency: 523.25, delay: 0, duration: 0.1, type: 'square', volume: 0.045 },
    { frequency: 659.25, delay: 0.08, duration: 0.1, type: 'square', volume: 0.045 },
    { frequency: 783.99, delay: 0.16, duration: 0.16, type: 'square', volume: 0.05 },
    { frequency: 1046.5, delay: 0.16, duration: 0.16, type: 'triangle', volume: 0.05 },
  ])
}

/** 16-bit arpeggio fanfare for level-up celebrations. */
export function playLevelUp(): void {
  const notes = [523.25, 659.25, 783.99, 1046.5, 1318.51, 1567.98, 2093]
  const tones: ToneSpec[] = []

  notes.forEach((frequency, index) => {
    tones.push({
      frequency,
      delay: index * 0.085,
      duration: index === notes.length - 1 ? 0.24 : 0.11,
      type: 'square',
      volume: 0.05,
    })
  })

  // Sustained triangle chord under the final note for a richer fanfare tail.
  const finalDelay = (notes.length - 1) * 0.085
  tones.push(
    {
      frequency: 523.25,
      delay: finalDelay,
      duration: 0.42,
      type: 'triangle',
      volume: 0.055,
    },
    {
      frequency: 659.25,
      delay: finalDelay,
      duration: 0.42,
      type: 'triangle',
      volume: 0.045,
    },
    {
      frequency: 783.99,
      delay: finalDelay,
      duration: 0.42,
      type: 'triangle',
      volume: 0.045,
    },
  )

  playTones(tones)
}
