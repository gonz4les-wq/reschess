import { useEffect, useRef, useState } from 'react'
import Home from './components/Home'
import Openings from './components/Openings'
import Training from './components/Training'
import SettingsSheet from './components/Settings'
import TabBar, { type Tab } from './components/TabBar'
import { OPENINGS, openingById, randomVariation, variationById } from './data/openings'
import { loadProgress, saveProgress, type Progress } from './lib/progress'
import { SettingsProvider } from './lib/settings'

type Session =
  | { kind: 'line'; id: string }
  | { kind: 'all'; openingId: string; index: number }
  | { kind: 'random'; id: string; nonce: number }

function Shell() {
  const [progress, setProgress] = useState<Progress>(loadProgress)
  const [tab, setTab] = useState<Tab>('training')
  const [openingId, setOpeningId] = useState<string | null>(null)
  const [session, setSession] = useState<Session | null>(null)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const saved = useRef(false)

  useEffect(() => {
    if (!saved.current) {
      saved.current = true
      return
    }
    saveProgress(progress)
  }, [progress])

  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [session, tab, openingId])

  const lines = OPENINGS[0].variations
  const opening = session?.kind === 'all' ? openingById(session.openingId) : undefined

  const active =
    session === null
      ? undefined
      : session.kind === 'all'
        ? opening?.variations[session.index]
        : variationById(session.id)

  const index = active ? lines.findIndex((v) => v.id === active.id) : -1

  let subtitle = ''
  let nextLabel = 'Next line'
  let hasNext = false

  if (session && active) {
    if (session.kind === 'line') {
      subtitle = `Line ${index + 1} of ${lines.length}`
      hasNext = index < lines.length - 1
    } else if (session.kind === 'all') {
      subtitle = `Training ${session.index + 1} / ${opening?.variations.length ?? 0}`
      hasNext = session.index < (opening?.variations.length ?? 0) - 1
    } else {
      subtitle = 'Random line'
      hasNext = true
      nextLabel = 'Another random'
    }
  }

  function finish(id: string, stars: number) {
    setProgress((prev) => ({
      ...prev,
      lastLineId: id,
      lessons: {
        ...prev.lessons,
        [id]: { stars: Math.max(prev.lessons[id]?.stars ?? 0, stars) },
      },
    }))
  }

  function goNext() {
    if (!session) return
    if (session.kind === 'line') {
      setSession(hasNext ? { kind: 'line', id: lines[index + 1].id } : null)
    } else if (session.kind === 'all') {
      setSession(
        hasNext ? { kind: 'all', openingId: session.openingId, index: session.index + 1 } : null,
      )
    } else {
      setSession({ kind: 'random', id: randomVariation(session.id).id, nonce: Date.now() })
    }
  }

  function startTrain(fromId?: string) {
    const list = openingById(fromId ?? OPENINGS[0].id)?.variations ?? []
    if (!list.length) return
    const firstUnfinished = list.findIndex((v) => !(progress.lessons[v.id]?.stars ?? 0))
    setSession({
      kind: 'all',
      openingId: fromId ?? OPENINGS[0].id,
      index: firstUnfinished === -1 ? 0 : firstUnfinished,
    })
  }

  function continueLearning() {
    const nextUp = lines.find((v) => !(progress.lessons[v.id]?.stars ?? 0)) ?? lines[0]
    setSession({ kind: 'line', id: nextUp.id })
  }

  if (session && active) {
    const key = `${session.kind}-${active.id}-${'index' in session ? session.index : ''}-${
      'nonce' in session ? session.nonce : ''
    }`
    return (
      <div className="app">
        <Training
          key={key}
          variation={active}
          mode={session.kind === 'line' ? 'learn' : 'test'}
          variant={session.kind === 'random' ? 'random' : 'line'}
          subtitle={subtitle}
          nextLabel={nextLabel}
          onNext={hasNext ? goNext : null}
          onExit={() => setSession(null)}
          onFinish={(stars) => finish(active.id, stars)}
        />
      </div>
    )
  }

  return (
    <div className="app">
      <div key={tab + (openingId ?? '')} className="tab-page">
        {tab === 'training' ? (
          <Home
            progress={progress}
            onContinue={continueLearning}
            onTrain={() => startTrain()}
            onRandom={() =>
              setSession({ kind: 'random', id: randomVariation().id, nonce: Date.now() })
            }
            onSettings={() => setSettingsOpen(true)}
          />
        ) : (
          <Openings
            progress={progress}
            openingId={openingId}
            onOpen={setOpeningId}
            onBack={() => setOpeningId(null)}
            onLearnLine={(id) => setSession({ kind: 'line', id })}
            onTrain={(id) => startTrain(id)}
            onPlay={() =>
              setSession({ kind: 'random', id: randomVariation().id, nonce: Date.now() })
            }
            onSettings={() => setSettingsOpen(true)}
          />
        )}
      </div>

      <TabBar
        tab={tab}
        onChange={(t) => {
          setTab(t)
          if (t === 'training') setOpeningId(null)
        }}
      />

      <SettingsSheet open={settingsOpen} onClose={() => setSettingsOpen(false)} />
    </div>
  )
}

export default function App() {
  return (
    <SettingsProvider>
      <Shell />
    </SettingsProvider>
  )
}
