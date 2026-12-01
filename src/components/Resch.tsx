import { pieceUrl, useSettings } from '../lib/settings'

export type Mood = 'idle' | 'happy' | 'sad' | 'thinking'

/** The coach is a quiet knight chip — no illustrated face. */
export function CoachAvatar({ mood = 'idle', size = 40 }: { mood?: Mood; size?: number }) {
  const { settings } = useSettings()
  return (
    <span
      className={`coach-avatar mood-${mood}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <img src={pieceUrl(settings.pieceSet, 'N')} alt="" draggable={false} />
    </span>
  )
}

export default function Coach({ mood = 'idle', text }: { mood?: Mood; text: string }) {
  return (
    <div className="coach">
      <CoachAvatar mood={mood} size={36} />
      <p key={text} className="coach-text">
        {text}
      </p>
    </div>
  )
}
