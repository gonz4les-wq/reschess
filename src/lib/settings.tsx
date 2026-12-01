import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

export type PieceSet = 'staunty' | 'cburnett' | 'alpha' | 'merida'
export type BoardTheme = 'blue' | 'green' | 'wood' | 'slate' | 'purple'
export type Speed = 'slow' | 'normal' | 'fast'
export type ArrowColor = 'blue' | 'green' | 'orange' | 'purple' | 'red'
export type CoachStyle = 'brief' | 'normal' | 'chatty'
export type Motion = 'smooth' | 'off'

export type Settings = {
  pieceSet: PieceSet
  board: BoardTheme
  arrow: ArrowColor
  speed: Speed
  coach: CoachStyle
  motion: Motion
}

export const PIECE_SETS: { id: PieceSet; label: string }[] = [
  { id: 'staunty', label: 'Staunty' },
  { id: 'cburnett', label: 'Classic' },
  { id: 'alpha', label: 'Alpha' },
  { id: 'merida', label: 'Merida' },
]

export const BOARDS: Record<BoardTheme, { label: string; light: string; dark: string }> = {
  blue: { label: 'Blue', light: '#e9f0f7', dark: '#5b8dbd' },
  green: { label: 'Green', light: '#ebecd0', dark: '#739552' },
  wood: { label: 'Wood', light: '#e9d5b3', dark: '#b07d52' },
  slate: { label: 'Slate', light: '#d9dfe7', dark: '#5a6676' },
  purple: { label: 'Purple', light: '#e7e2f5', dark: '#7d6bb0' },
}

export const ARROWS: Record<ArrowColor, { label: string; color: string }> = {
  blue: { label: 'Blue', color: '#2f6fae' },
  green: { label: 'Green', color: '#2f8f5b' },
  orange: { label: 'Orange', color: '#c9762f' },
  purple: { label: 'Purple', color: '#7a5cc4' },
  red: { label: 'Red', color: '#c0504d' },
}

export const SPEEDS: Record<Speed, { label: string; reply: number; anim: number }> = {
  slow: { label: 'Slow', reply: 1100, anim: 320 },
  normal: { label: 'Normal', reply: 620, anim: 200 },
  fast: { label: 'Fast', reply: 260, anim: 110 },
}

export const COACH_STYLES: { id: CoachStyle; label: string }[] = [
  { id: 'brief', label: 'Brief' },
  { id: 'normal', label: 'Normal' },
  { id: 'chatty', label: 'Chatty' },
]

const KEY = 'reschess.settings.v1'

export const DEFAULT_SETTINGS: Settings = {
  pieceSet: 'staunty',
  board: 'blue',
  arrow: 'blue',
  speed: 'normal',
  coach: 'normal',
  motion: 'smooth',
}

export const MOTIONS: { id: Motion; label: string }[] = [
  { id: 'smooth', label: 'Smooth' },
  { id: 'off', label: 'Off' },
]

export function loadSettings(): Settings {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return DEFAULT_SETTINGS
    return { ...DEFAULT_SETTINGS, ...(JSON.parse(raw) as Partial<Settings>) }
  } catch {
    return DEFAULT_SETTINGS
  }
}

export function saveSettings(settings: Settings) {
  try {
    localStorage.setItem(KEY, JSON.stringify(settings))
  } catch {
    /* ignore */
  }
}

export function pieceUrl(set: PieceSet, piece: string) {
  const colour = piece === piece.toLowerCase() ? 'b' : 'w'
  return `${import.meta.env.BASE_URL}pieces/${set}/${colour}${piece.toUpperCase()}.svg`
}

/** First sentence only — used by the brief coach. */
export function brief(text: string) {
  if (text.split(/\s+/).length <= 6) return text
  const cut = text.search(/\.\s/)
  return cut > 0 ? text.slice(0, cut + 1) : text
}

type Ctx = { settings: Settings; update: (patch: Partial<Settings>) => void }

const SettingsCtx = createContext<Ctx>({ settings: DEFAULT_SETTINGS, update: () => {} })

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<Settings>(loadSettings)

  useEffect(() => {
    saveSettings(settings)
    const board = BOARDS[settings.board]
    const root = document.documentElement
    root.style.setProperty('--light-sq', board.light)
    root.style.setProperty('--dark-sq', board.dark)
    root.style.setProperty('--arrow', ARROWS[settings.arrow].color)
    root.style.setProperty(
      '--move-ms',
      settings.motion === 'off' ? '0ms' : `${SPEEDS[settings.speed].anim}ms`,
    )
    root.dataset.motion = settings.motion
  }, [settings])

  return (
    <SettingsCtx.Provider
      value={{ settings, update: (patch) => setSettings((s) => ({ ...s, ...patch })) }}
    >
      {children}
    </SettingsCtx.Provider>
  )
}

export function useSettings() {
  return useContext(SettingsCtx)
}
