import { useEffect, useMemo, useRef, useState } from 'react'
import type { Square } from 'chess.js'
import { positionAfter, moveAt } from '../chess/position'
import type { Variation } from '../data/openings'
import {
  CHATTER,
  DONE,
  LEARN_DONE,
  LEARN_INTRO,
  PRAISE,
  RANDOM_INTRO,
  RESTART,
  TEST_INTRO,
  pick,
  wrongLearn,
  wrongTest,
} from '../data/coachLines'
import { SPEEDS, brief, useSettings } from '../lib/settings'
import Board, { type BoardArrow } from './Board'
import Coach, { type Mood } from './Resch'

export type Mode = 'learn' | 'test'
type Phase = 'learn' | 'go' | 'test' | 'done'

type Props = {
  variation: Variation
  mode: Mode
  subtitle: string
  variant?: 'line' | 'random'
  onExit: () => void
  onFinish: (stars: number) => void
  onNext: (() => void) | null
  nextLabel: string
}

const ALL_SQUARES: Square[] = []
for (const f of 'abcdefgh') for (let r = 1; r <= 8; r++) ALL_SQUARES.push(`${f}${r}` as Square)

export default function Training({
  variation,
  mode,
  subtitle,
  variant = 'line',
  onExit,
  onFinish,
  onNext,
  nextLabel,
}: Props) {
  const { settings } = useSettings()
  const moves = variation.moves
  const total = moves.length
  const userColor = variation.side ?? 'w'

  const [phase, setPhase] = useState<Phase>(mode === 'learn' ? 'learn' : 'test')
  const [ply, setPly] = useState(0)
  const [selected, setSelected] = useState<string | null>(null)
  const [reveal, setReveal] = useState<{ from: string; to: string; tone: 'hint' | 'wrong' } | null>(
    null,
  )
  const [msg, setMsg] = useState(() =>
    variant === 'random' ? pick(RANDOM_INTRO) : mode === 'learn' ? pick(LEARN_INTRO) : pick(TEST_INTRO),
  )
  const [mood, setMood] = useState<Mood>('idle')
  const [mistakes, setMistakes] = useState(0)
  const [hints, setHints] = useState(0)
  const [stars, setStars] = useState(0)
  const finished = useRef(false)
  const timers = useRef<number[]>([])

  const later = (fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms)
    timers.current.push(id)
  }
  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), [])

  /* Coach voice depends on the chosen style. */
  const speak = (text: string) => {
    if (settings.coach === 'brief') setMsg(brief(text))
    else if (settings.coach === 'chatty') setMsg(`${text} ${pick(CHATTER)}`)
    else setMsg(text)
  }

  const position = useMemo(() => positionAfter(moves, ply), [moves, ply])
  const fen = position.fen()

  const noteFor = (i: number) => {
    if (variation.notes[i]) return variation.notes[i]
    const prefix = i % 2 === 0 ? '' : '…'
    return `${prefix}${moves[i]}. Natural development — keep the d5 square in mind.`
  }

  const lastMove = useMemo(() => {
    if (ply === 0) return null
    const m = moveAt(moves, ply - 1)
    return { from: m.from, to: m.to }
  }, [moves, ply])

  const playing = phase === 'learn' || phase === 'test'
  const onMove = position.turn() === userColor
  const yourTurn = playing && onMove && ply < total

  const userDone = userColor === 'w' ? Math.ceil(ply / 2) : Math.floor(ply / 2)
  const userTotal = userColor === 'w' ? Math.ceil(total / 2) : Math.floor(total / 2)

  /* The opponent answers by itself, at the chosen pace. */
  useEffect(() => {
    if (!playing || ply >= total) return
    if (onMove) return
    const t = window.setTimeout(() => {
      setPly(ply + 1)
      const note = variation.notes[ply]
      if (note) speak(note)
    }, SPEEDS[settings.speed].reply)
    return () => window.clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing, ply, total, onMove, settings.speed])

  /* Explain the move you are about to play (learn phase only). */
  useEffect(() => {
    if (phase !== 'learn' || ply >= total || !onMove) return
    speak(noteFor(ply))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, ply, total, onMove])

  /* Line finished. */
  useEffect(() => {
    if (ply < total) return
    if (phase === 'learn') {
      setPhase('go')
      setMood('happy')
      setMsg(pick(LEARN_DONE))
      return
    }
    if (phase === 'test' && !finished.current) {
      finished.current = true
      const s = hints === 0 && mistakes === 0 ? 3 : hints === 0 ? 2 : 1
      setStars(s)
      setPhase('done')
      setMood('happy')
      setMsg(pick(DONE))
      onFinish(s)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ply, total, phase])

  const targets = useMemo(() => {
    if (!selected || !playing) return []
    try {
      return position.moves({ square: selected as Square, verbose: true }).map((m) => m.to as string)
    } catch {
      return []
    }
  }, [selected, position, playing])

  const checkSquare = useMemo(() => {
    if (!position.inCheck()) return null
    const turn = position.turn()
    for (const sq of ALL_SQUARES) {
      const p = position.get(sq)
      if (p && p.type === 'k' && p.color === turn) return sq
    }
    return null
  }, [position])

  const arrow: BoardArrow | null = useMemo(() => {
    if (reveal) return { from: reveal.from, to: reveal.to, tone: reveal.tone }
    if (phase === 'learn' && onMove && ply < total) {
      const m = moveAt(moves, ply)
      return { from: m.from, to: m.to, tone: 'move' }
    }
    if (phase === 'learn' && lastMove) {
      return { from: lastMove.from, to: lastMove.to, tone: 'last' }
    }
    return null
  }, [reveal, phase, onMove, ply, total, moves, lastMove])

  /* A tap that lands while the opponent is still moving is remembered, not dropped. */
  const pendingTap = useRef<string | null>(null)

  useEffect(() => {
    if (!yourTurn) return
    const sq = pendingTap.current
    if (!sq) return
    pendingTap.current = null
    const piece = position.get(sq as Square)
    if (piece && piece.color === userColor) setSelected(sq)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [yourTurn, fen])

  function restartTest() {
    setPly(0)
    setSelected(null)
    setReveal(null)
    speak(pick(RESTART))
    setMood('idle')
  }

  function attempt(from: string, to: string) {
    if (!yourTurn) return
    const expectedSan = moves[ply]
    const trial = positionAfter(moves, ply)
    let played
    try {
      played = trial.move({ from, to, promotion: 'q' })
    } catch {
      setSelected(null)
      return
    }
    const reference = positionAfter(moves, ply)
    const expected = reference.move(expectedSan)

    if (played.san === expected.san) {
      setSelected(null)
      setReveal(null)
      setMood('happy')
      setPly(ply + 1)
      if (phase === 'test') speak(pick(PRAISE))
      return
    }

    setSelected(null)
    if (phase === 'test') setMistakes((m) => m + 1)
    setMood('sad')

    if (phase === 'learn') {
      setReveal({ from: expected.from, to: expected.to, tone: 'wrong' })
      speak(pick(wrongLearn(played.san, expected.san)))
      later(() => setReveal(null), 2600)
      return
    }

    setReveal({ from: expected.from, to: expected.to, tone: 'wrong' })
    speak(pick(wrongTest(played.san, expected.san)))
    later(() => {
      setReveal(null)
      restartTest()
    }, 1700)
  }

  function handleSquare(sq: string) {
    if (!yourTurn) {
      pendingTap.current = sq
      return
    }
    if (selected) {
      if (targets.includes(sq)) {
        attempt(selected, sq)
        return
      }
      if (selected === sq) {
        setSelected(null)
        return
      }
    }
    const piece = position.get(sq as Square)
    setSelected(piece && piece.color === userColor ? sq : null)
  }

  function giveHint() {
    if (phase !== 'test' || ply >= total) return
    const m = moveAt(moves, ply)
    setHints((h) => h + 1)
    setReveal({ from: m.from, to: m.to, tone: 'hint' })
    speak(`It is ${m.san}.`)
    later(() => setReveal(null), 2600)
  }

  function startTest() {
    setPly(0)
    setPhase('test')
    setSelected(null)
    setReveal(null)
    setMood('idle')
    setMistakes(0)
    setHints(0)
    speak(pick(TEST_INTRO))
  }

  return (
    <div className="screen">
      <header className="bar">
        <button className="back" onClick={onExit} aria-label="Back">
          <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true">
            <path
              d="M14.5 5.5 8 12l6.5 6.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
        <div className="bar-title">
          <strong>{variation.name}</strong>
          <span>
            {subtitle} · {userDone}/{userTotal}
          </span>
        </div>
        <span className={userColor === 'w' ? 'side-chip w' : 'side-chip b'}>
          {userColor === 'w' ? 'White' : 'Black'}
        </span>
      </header>

      <div className="progressbar">
        <div style={{ width: `${(ply / total) * 100}%` }} />
      </div>

      <Coach mood={mood} text={msg} />

      <div className="board-wrap">
        <Board
          fen={fen}
          selected={selected}
          targets={targets}
          lastMove={lastMove}
          arrow={arrow}
          checkSquare={checkSquare}
          wrong={reveal?.tone === 'wrong' ? { from: reveal.from, to: reveal.to } : null}
          onSquare={handleSquare}
        />
      </div>

      <div className="actions">
        {phase === 'learn' && (
          <>
            {ply < total && (
              <p className="tap-hint">
                Play <b>{moves[ply]}</b> — the arrow shows where it goes
              </p>
            )}
            {ply > 0 && (
              <button className="btn ghost" onClick={() => setPly(0)}>
                Restart line
              </button>
            )}
          </>
        )}

        {phase === 'go' && (
          <button className="btn primary wide" onClick={startTest}>
            Go on — play it yourself
          </button>
        )}

        {phase === 'test' && (
          <>
            <button className="btn ghost" onClick={giveHint} disabled={!yourTurn}>
              Hint
            </button>
            <button className="btn ghost" onClick={restartTest} disabled={ply === 0}>
              Restart
            </button>
          </>
        )}

        {phase === 'done' && (
          <>
            <div className="stars" aria-label={`${stars} of 3`}>
              {[1, 2, 3].map((s) => (
                <span key={s} className={s <= stars ? 'star on' : 'star'}>
                  ★
                </span>
              ))}
            </div>
            {onNext ? (
              <button className="btn primary" onClick={onNext}>
                {nextLabel}
              </button>
            ) : (
              <button className="btn primary" onClick={onExit}>
                Back to lines
              </button>
            )}
          </>
        )}
      </div>
    </div>
  )
}
