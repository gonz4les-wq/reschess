export type Mood = 'idle' | 'happy' | 'sad' | 'thinking'

function Eyes({ mood }: { mood: Mood }) {
  if (mood === 'happy') {
    return (
      <g stroke="#241d2b" strokeWidth="2.8" fill="none" strokeLinecap="round">
        <path d="M42.5 65.5c2.4-4 7.1-4 9.5 0" />
        <path d="M69 65.5c2.4-4 7.1-4 9.5 0" />
      </g>
    )
  }
  if (mood === 'sad') {
    return (
      <g>
        <ellipse cx="47" cy="69" rx="5.6" ry="6.2" fill="#241d2b" />
        <ellipse cx="73" cy="69" rx="5.6" ry="6.2" fill="#241d2b" />
        <circle cx="45.4" cy="67" r="1.5" fill="#fff" opacity="0.9" />
        <circle cx="71.4" cy="67" r="1.5" fill="#fff" opacity="0.9" />
        <path
          d="M40 58.5c3-1.6 6.6-1.2 9 0.8"
          stroke="#241d2b"
          strokeWidth="2.2"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M71 59.3c2.4-2 6-2.4 9-0.8"
          stroke="#241d2b"
          strokeWidth="2.2"
          fill="none"
          strokeLinecap="round"
        />
      </g>
    )
  }
  if (mood === 'thinking') {
    return (
      <g>
        <ellipse cx="47" cy="66.5" rx="5.6" ry="6.4" fill="#241d2b" />
        <ellipse cx="73" cy="66.5" rx="5.6" ry="6.4" fill="#241d2b" />
        <circle cx="45.2" cy="64.4" r="1.7" fill="#fff" opacity="0.95" />
        <circle cx="71.2" cy="64.4" r="1.7" fill="#fff" opacity="0.95" />
        <path
          d="M68 55.5c3.4-1.4 7-1 9.6 1.2"
          stroke="#241d2b"
          strokeWidth="2.2"
          fill="none"
          strokeLinecap="round"
        />
      </g>
    )
  }
  return (
    <g>
      <ellipse cx="47" cy="66.5" rx="5.8" ry="6.6" fill="#241d2b" />
      <ellipse cx="73" cy="66.5" rx="5.8" ry="6.6" fill="#241d2b" />
      <circle cx="45.1" cy="64.2" r="1.9" fill="#fff" opacity="0.95" />
      <circle cx="71.1" cy="64.2" r="1.9" fill="#fff" opacity="0.95" />
      <circle cx="48.6" cy="68.6" r="0.9" fill="#fff" opacity="0.55" />
      <circle cx="74.6" cy="68.6" r="0.9" fill="#fff" opacity="0.55" />
    </g>
  )
}

export function ReschAvatar({ mood = 'idle', size = 96 }: { mood?: Mood; size?: number }) {
  return (
    <svg
      className={`resch resch-${mood}`}
      width={size}
      height={size * 1.1}
      viewBox="0 0 120 132"
      role="img"
      aria-label="Resch, your chess coach"
    >
      <defs>
        <radialGradient id="resch-glow" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#f2c14e" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#f2c14e" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="resch-hoodie" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2b2b3c" />
          <stop offset="100%" stopColor="#171722" />
        </linearGradient>
      </defs>

      <circle cx="60" cy="60" r="58" fill="url(#resch-glow)" />

      {/* shoulders / hoodie */}
      <path
        d="M18 130c0-23 18-37 42-37s42 14 42 37z"
        fill="url(#resch-hoodie)"
        stroke="#3d3d55"
        strokeWidth="1.6"
      />
      <path
        d="M44 96c4.5 6.5 27.5 6.5 32 0"
        fill="none"
        stroke="#3d3d55"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* collar accent */}
      <path
        d="M52 99.5c3 8 13 8 16 0"
        fill="none"
        stroke="#f2c14e"
        strokeOpacity="0.75"
        strokeWidth="2.2"
        strokeLinecap="round"
      />

      {/* neck */}
      <path d="M52 88h16v12c-4 3-12 3-16 0z" fill="#ecc6ac" />

      {/* ears */}
      <circle cx="26.5" cy="63" r="6.2" fill="#f8ddc9" />
      <circle cx="93.5" cy="63" r="6.2" fill="#f8ddc9" />

      {/* head */}
      <ellipse cx="60" cy="61" rx="34" ry="35" fill="#f8ddc9" />

      {/* hair: cap + bangs + side locks */}
      <path
        d="M22.5 63c-3-28 15.5-45 37.5-45s40.5 17 37.5 45c-2.5-11-5-19-10-24-11.5 9.5-38.5 11.5-53 4-6.5 6-9.5 12-12 20z"
        fill="#15121c"
      />
      <path d="M24 57c-3.6 11-3 21 1.5 29 3.4-8 2.6-17 4.5-25z" fill="#15121c" />
      <path d="M96 57c3.6 11 3 21-1.5 29-3.4-8-2.6-17-4.5-25z" fill="#15121c" />
      <path
        d="M33 40c6-10 15-15 27-15"
        stroke="#2c2638"
        strokeWidth="2.4"
        fill="none"
        strokeLinecap="round"
        opacity="0.85"
      />

      <Eyes mood={mood} />

      {/* blush */}
      <ellipse cx="33.5" cy="76" rx="6.4" ry="3.6" fill="#f0a7a0" opacity="0.55" />
      <ellipse cx="86.5" cy="76" rx="6.4" ry="3.6" fill="#f0a7a0" opacity="0.55" />

      {/* mouth */}
      {mood === 'sad' ? (
        <path
          d="M54 84c2.2-2.6 8.8-2.6 11 0"
          stroke="#8d5a4c"
          strokeWidth="2.2"
          fill="none"
          strokeLinecap="round"
        />
      ) : mood === 'happy' ? (
        <path
          d="M53 79.5c1.6 4.4 12.4 4.4 14 0"
          stroke="#8d5a4c"
          strokeWidth="2.4"
          fill="none"
          strokeLinecap="round"
        />
      ) : (
        <path
          d="M55.5 81c1.8 2.6 7.2 2.6 9 0"
          stroke="#8d5a4c"
          strokeWidth="2.2"
          fill="none"
          strokeLinecap="round"
        />
      )}
    </svg>
  )
}

export default function Coach({
  mood = 'idle',
  text,
  title = 'Resch',
}: {
  mood?: Mood
  text: string
  title?: string
}) {
  return (
    <div className="coach">
      <ReschAvatar mood={mood} size={72} />
      <div className="bubble">
        <span className="bubble-name">{title}</span>
        <p>{text}</p>
      </div>
    </div>
  )
}
