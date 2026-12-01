import { useEffect, useState } from 'react'
import Home, { type Progress } from './components/Home'
import Training from './components/Training'
import { VARIATIONS, variationById } from './data/openings'
import { ReschAvatar } from './components/Coach'

const STORAGE_KEY = 'reschess.progress.v1'

function loadProgress(): Progress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return {}
    const parsed = JSON.parse(raw)
    return typeof parsed === 'object' && parsed ? (parsed as Progress) : {}
  } catch {
    return {}
  }
}

export default function App() {
  const [progress, setProgress] = useState<Progress>(loadProgress)
  const [activeId, setActiveId] = useState<string | null>(null)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
    } catch {
      /* storage blocked — learning still works, progress just won't persist */
    }
  }, [progress])

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [activeId])

  const active = activeId ? variationById(activeId) : undefined
  const index = active ? VARIATIONS.findIndex((v) => v.id === active.id) : -1
  const next = index >= 0 && index < VARIATIONS.length - 1 ? VARIATIONS[index + 1] : null

  function complete(id: string, stars: number) {
    setProgress((prev) => {
      const best = Math.max(prev[id]?.stars ?? 0, stars)
      return { ...prev, [id]: { stars: best } }
    })
  }

  return (
    <div className="app">
      <header className="topbar">
        <button className="brand" onClick={() => setActiveId(null)} aria-label="reschess home">
          <span className="mark" aria-hidden="true">
            ♞
          </span>
          <span className="brand-text">
            reschess
            <small>english opening trainer</small>
          </span>
        </button>
        {active && (
          <div className="topbar-coach">
            <ReschAvatar mood="idle" size={30} />
            <span>with Resch</span>
          </div>
        )}
      </header>

      {active ? (
        <Training
          key={active.id}
          variation={active}
          bestStars={progress[active.id]?.stars ?? 0}
          onComplete={complete}
          onExit={() => setActiveId(null)}
          onNext={() => next && setActiveId(next.id)}
          hasNext={!!next}
        />
      ) : (
        <Home progress={progress} onStart={setActiveId} />
      )}
    </div>
  )
}
