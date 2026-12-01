import { useEffect, useRef, useState } from 'react'
import Home from './components/Home'
import Openings from './components/Openings'
import Training from './components/Training'
import SettingsSheet from './components/Settings'
import TabBar, { type Tab } from './components/TabBar'
import {
  OPENINGS,
  openingById,
  openingForVariation,
  randomVariation,
  variationById,
} from './data/openings'
import { loadProgress, saveProgress, type Progress } from './lib/progress'
import { SettingsProvider } from './lib/settings'

type Session =
  | { kind: 'line'; id: string }
  | { kind: 'random'; id: string; openingId: string; nonce: number }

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

  const opening =
    session?.kind === 'random'
      ? openingById(session.openingId)
      : session?.kind === 'line'
        ? openingForVariation(session.id)
        : undefined
  const lines = opening?.variations ?? OPENINGS[0].variations

  const active = session ? variationById(session.id) : undefined

  const index = active ? lines.findIndex((v) => v.id === active.id) : -1

  let subtitle = ''
  let nextLabel = 'Next line'
  let hasNext = false

  if (session && active) {
    if (session.kind === 'line') {
      subtitle = `Line ${index + 1} of ${lines.length}`
      hasNext = index < lines.length - 1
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
    } else {
      setSession({
        kind: 'random',
        id: randomVariation(session.openingId, session.id).id,
        openingId: session.openingId,
        nonce: Date.now(),
      })
    }
  }

  /** Train = resume at the first line you have not mastered, coach first. */
  function startTrain(fromId?: string) {
    const list = openingById(fromId ?? OPENINGS[0].id)?.variations ?? []
    if (!list.length) return
    const firstUnfinished = list.findIndex((v) => !(progress.lessons[v.id]?.stars ?? 0))
    const line = list[firstUnfinished === -1 ? 0 : firstUnfinished]
    setSession({ kind: 'line', id: line.id })
  }

  function continueLearning() {
    const all = OPENINGS.flatMap((o) => o.variations)
    const nextUp = all.find((v) => !(progress.lessons[v.id]?.stars ?? 0)) ?? all[0]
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
            onRandom={() => {
              const v = randomVariation()
              setSession({
                kind: 'random',
                id: v.id,
                openingId: openingForVariation(v.id)?.id ?? OPENINGS[0].id,
                nonce: Date.now(),
              })
            }}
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
            onPlay={(id) =>
              setSession({
                kind: 'random',
                id: randomVariation(id).id,
                openingId: id,
                nonce: Date.now(),
              })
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
