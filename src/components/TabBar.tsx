export type Tab = 'training' | 'openings'

export default function TabBar({ tab, onChange }: { tab: Tab; onChange: (t: Tab) => void }) {
  return (
    <nav className="tabbar" aria-label="Sections">
      <button
        className={tab === 'training' ? 'tab on' : 'tab'}
        onClick={() => onChange('training')}
        aria-current={tab === 'training' ? 'page' : undefined}
      >
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <rect
            x="3.2"
            y="3.2"
            width="17.6"
            height="17.6"
            rx="3"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
          />
          <path d="M9 3.4v17.2M15 3.4v17.2M3.4 9h17.2M3.4 15h17.2" stroke="currentColor" strokeWidth="1.1" />
        </svg>
        <span>Training</span>
      </button>
      <button
        className={tab === 'openings' ? 'tab on' : 'tab'}
        onClick={() => onChange('openings')}
        aria-current={tab === 'openings' ? 'page' : undefined}
      >
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <path
            d="M4 5.5A1.5 1.5 0 0 1 5.5 4H11v16H5.5A1.5 1.5 0 0 1 4 18.5z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path
            d="M20 5.5A1.5 1.5 0 0 0 18.5 4H13v16h5.5A1.5 1.5 0 0 0 20 18.5z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
          />
        </svg>
        <span>Openings</span>
      </button>
    </nav>
  )
}
