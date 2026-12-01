import { useEffect, useMemo, useRef, useState } from 'react'
import type { Square } from 'chess.js'
import { positionAfter, moveAt, describeMove, movePairs } from '../chess/position'
import type { Variation } from '../data/openings'
import Board, { type BoardArrow } from './Board'
import Coach, { type Mood } from './Coach'

const CHECKPOINT_EVERY = 4 // 4 plies = 2 white moves

type Phase = 'demo' | 'practice' | 'done'

type Props = {
  variation: Variation
  onExit: () => void
  onComplete: (id: string, stars: number) => void
  onNext: () => void
  hasNext: boolean
  bestStars: number
}

const ALL_SQUARES: Square[] = []
for (const f of 'abcdefgh') for (let r = 1; r <= 8; r++) ALL_SQUARES.push(`${f}${r}` as Square)

export default function Training({
  variation,
  onExit,
  onComplete,
  onNext,
  hasNext,
  bestStars,
}: Props) {
  const moves = variation.moves
  const total = moves.length

  const [ply, setPly] = useState(0)
  const [phase, setPhase] = useState<Phase>('demo')
  const [auto, setAuto] = useState(true)
  const [selected, setSelected] = useState<string | null>(null)
  const [hint, setHint] = useState<{ from: string; to: string; level: 1 | 2 } | null>(null)
  const [msg, setMsg] = useState(variation.summary)
  const [mood, setMood] = useState<Mood>('idle')
  const [replay, setReplay] = useState<{ from: number; to: number; cursor: number } | null>(null)
  const [wrong, setWrong] = useState<{ from: string; to: string } | null>(null)
  const [mistakes, setMistakes] = useState(0)
  const [hintsUsed, setHintsUsed] = useState(0)
  const [stars, setStars] = useState(0)

  const hintedPlies = useRef<Set<number>>(new Set())
  const completeRef = useRef(onComplete)
  completeRef.current = onComplete

  const position = useMemo(() => positionAfter(moves, ply), [moves, ply])
  const fen = position.fen()

  const lastMove = useMemo(() => {
    if (ply === 0) return null
    const m = moveAt(moves, ply - 1)
    return { from: m.from, to: m.to }
  }, [moves, ply])

  const noteFor = (i: number) => {
    if (variation.notes[i]) return variation.notes[i]
    const prefix = i % 2 === 0 ? '' : '…'
    return `${prefix}${moves[i]}. Keep developing and keep an eye on the d5 square.`
  }

  /* ---------------- guided demo ---------------- */
  useEffect(() => {
    if (phase !== 'demo' || !auto) return
    if (ply >= total) {
      setAuto(false)
      setMood('happy')
      setMsg(
        `That is ${variation.name} — ${Math.ceil(total / 2)} moves. Now it is your turn to do the thinking; I only step in when you need me.`,
      )
      return
    }
    const delay = ply === 0 ? 900 : 1150
    const t = window.setTimeout(() => setPly((p) => Math.min(p + 1, total)), delay)
    return () => window.clearTimeout(t)
  }, [phase, auto, ply, total, variation.name])

  /* coach explains each guided move */
  useEffect(() => {
    if (phase !== 'demo' || ply === 0 || ply >= total) return
    setMsg(noteFor(ply - 1))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, ply, total])

  /* ---------------- practice: black replies automatically ---------------- */
  useEffect(() => {
    if (phase !== 'practice' || replay) return
    if (ply >= total) return
    if (ply % 2 === 0) return
    const t = window.setTimeout(() => {
      setPly((p) => p + 1)
      setMsg(noteFor(ply))
    }, 780)
    return () => window.clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, ply, replay, total])

  /* ---------------- practice complete ---------------- */
  useEffect(() => {
    if (phase !== 'practice' || ply < total) return
    const s = mistakes === 0 && hintsUsed === 0 ? 3 : mistakes <= 1 && hintsUsed <= 1 ? 2 : 1
    setStars(s)
    setPhase('done')
    setMood('happy')
    const slip = mistakes === 0 ? 'Flawless — no slips, no hints.' : `You needed ${mistakes} correction${mistakes > 1 ? 's' : ''} and ${hintsUsed} hint${hintsUsed === 1 ? '' : 's'}.`
    setMsg(`${slip} ${variation.plan}`)
    completeRef.current(variation.id, s)
  }, [phase, ply, total, mistakes, hintsUsed, variation])

  /* ---------------- correction playback ---------------- */
  useEffect(() => {
    if (!replay) return
    if (replay.cursor >= replay.to) {
      const t = window.setTimeout(() => {
        setPly(replay.from)
        setReplay(null)
        setMood('idle')
        setMsg('Back at your checkpoint. Those moves are yours again — same idea, your turn.')
      }, 1200)
      return () => window.clearTimeout(t)
    }
    const idx = replay.cursor
    const t = window.setTimeout(() => {
      const m = moveAt(moves, idx)
      setPly(idx + 1)
      setReplay({ ...replay, cursor: idx + 1 })
      setMsg(`${idx % 2 === 0 ? '' : '…'}${m.san} — ${noteFor(idx)}`)
    }, 950)
    return () => window.clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [replay, moves])

  /* ---------------- derived ---------------- */
  const legalTargets = useMemo(() => {
    if (!selected || phase !== 'practice' || replay) return []
    try {
      return position.moves({ square: selected as Square, verbose: true }).map((m) => m.to as string)
    } catch {
      return []
    }
  }, [selected, position, phase, replay])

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
    if (replay && replay.cursor > replay.from) {
      const m = moveAt(moves, replay.cursor - 1)
      return { from: m.from, to: m.to, tone: 'demo' }
    }
    if (hint && hint.level === 2) return { from: hint.from, to: hint.to, tone: 'hint' }
    if (lastMove) return { from: lastMove.from, to: lastMove.to, tone: phase === 'demo' ? 'demo' : 'last' }
    return null
  }, [replay, hint, lastMove, phase, moves])

  const yourTurn = phase === 'practice' && !replay && ply % 2 === 0 && ply < total

  /* ---------------- actions ---------------- */
  function startPractice() {
    setPhase('practice')
    setPly(0)
    setAuto(false)
    setSelected(null)
    setHint(null)
    setReplay(null)
    setWrong(null)
    setMistakes(0)
    setHintsUsed(0)
    setStars(0)
    hintedPlies.current = new Set()
    setMood('idle')
    setMsg('Your turn as White. Play 1.c4 from the start — then the whole line is yours. I will only jump in when you need me.')
  }

  function restartGuided() {
    setPhase('demo')
    setPly(0)
    setAuto(true)
    setSelected(null)
    setHint(null)
    setReplay(null)
    setWrong(null)
    setMood('idle')
    setMsg(variation.summary)
  }

  function giveHint() {
    if (phase !== 'practice' || replay || ply >= total) return
    const m = moveAt(moves, ply)
    if (!hintedPlies.current.has(ply)) {
      hintedPlies.current.add(ply)
      setHintsUsed((h) => h + 1)
    }
    if (!hint) {
      setHint({ from: m.from, to: m.to, level: 1 })
      setMood('thinking')
      setMsg(
        `Hint — it is ${describeMove(m)}. Think about what that piece attacks or defends here, then press hint again and I will draw the arrow.`,
      )
      return
    }
    setHint({ from: m.from, to: m.to, level: 2 })
    setMood('thinking')
    setMsg(`Hint — ${m.from} → ${m.to} plays ${m.san}. That is the move. Your turn.`)
  }

  function showMe() {
    if (phase !== 'practice' || replay || ply >= total) return
    const m = moveAt(moves, ply)
    if (!hintedPlies.current.has(ply)) {
      hintedPlies.current.add(ply)
      setHintsUsed((h) => h + 1)
    }
    setHint(null)
    setSelected(null)
    setMood('happy')
    setPly(ply + 1)
    setMsg(`I will play it: ${m.san}. ${noteFor(ply)}`)
  }

  function attemptMove(from: string, to: string) {
    if (phase !== 'practice' || replay || ply >= total) return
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
      setHint(null)
      setWrong(null)
      setMood('happy')
      setPly(ply + 1)
      setMsg(`✓ ${played.san} — ${noteFor(ply)}`)
      return
    }

    setSelected(null)
    setMistakes((m) => m + 1)
    setMood('sad')
    setWrong({ from, to })
    window.setTimeout(() => setWrong(null), 950)

    const checkpoint = Math.floor(ply / CHECKPOINT_EVERY) * CHECKPOINT_EVERY

    if (checkpoint === ply) {
      setHint({ from: expected.from, to: expected.to, level: 2 })
      setMsg(
        `That was ${played.san}. This is a checkpoint, so the line plays ${expected.san} right here — I drew the arrow. Try it now.`,
      )
      return
    }

    setMsg(
      `That was ${played.san}. The line plays ${expected.san}. Watch the last right moves, then you take over for them.`,
    )
    window.setTimeout(() => {
      setPly(checkpoint)
      setReplay({ from: checkpoint, to: ply, cursor: checkpoint })
    }, 1300)
  }

  function handleSquare(sq: string) {
    if (phase !== 'practice' || replay) return
    if (position.turn() !== 'w' || ply >= total) return

    if (selected) {
      const legal = legalTargets.includes(sq)
      if (legal) {
        attemptMove(selected, sq)
        return
      }
    }
    const piece = position.get(sq as Square)
    if (piece && piece.color === 'w') {
      setSelected(sq)
      setHint(null)
    } else {
      setSelected(null)
    }
  }

  const pairs = movePairs(moves)
  const progressPct = Math.round((ply / total) * 100)

  return (
    <div className="train">
      <header className="train-head">
        <button className="ghost small" onClick={onExit}>
          ← All lines
        </button>
        <div className="train-head-title">
          <span className="eco">{variation.eco}</span>
          <span>{variation.name}</span>
        </div>
        <span className={`phase-pill ${phase}`}>
          {phase === 'demo' ? 'Guided' : phase === 'practice' ? 'Your turn' : 'Complete'}
        </span>
      </header>

      <div className="train-body">
        <div className="board-col">
          <Board
            fen={fen}
            selected={selected}
            legalTargets={legalTargets}
            lastMove={lastMove}
            arrow={arrow}
            hintFrom={hint?.from ?? null}
            checkSquare={checkSquare}
            wrong={wrong}
            interactive={yourTurn && !!selected}
            onSquare={handleSquare}
          />
          <div className="progress-line">
            <div className="bar">
              <div className="fill" style={{ width: `${progressPct}%` }} />
            </div>
            <div className="progress-meta">
              <span>
                {Math.ceil(ply / 2)} / {Math.ceil(total / 2)} moves
              </span>
              <span className="sep">·</span>
              <span>checkpoint every 2 white moves</span>
              <span className="sep">·</span>
              <span>
                {mistakes} slip{mistakes === 1 ? '' : 's'}, {hintsUsed} hint
                {hintsUsed === 1 ? '' : 's'}
              </span>
            </div>
          </div>
        </div>

        <aside className="panel">
          <Coach mood={mood} text={msg} />

          {phase !== 'done' && (
            <div className="controls">
              {phase === 'demo' ? (
                <>
                  <button className="primary" onClick={startPractice}>
                    Play it yourself →
                  </button>
                  <button className="secondary" onClick={() => setAuto((a) => !a)}>
                    {auto ? 'Pause' : 'Play'}
                  </button>
                  <button
                    className="secondary"
                    onClick={() => {
                      setAuto(false)
                      setPly((p) => Math.min(p + 1, total))
                    }}
                    disabled={ply >= total}
                  >
                    Next move
                  </button>
                  <button className="ghost" onClick={restartGuided}>
                    ↺ Restart
                  </button>
                </>
              ) : (
                <>
                  <button className="secondary" onClick={giveHint}>
                    💡 Hint
                  </button>
                  <button className="secondary" onClick={showMe}>
                    Show me
                  </button>
                  <button className="ghost" onClick={startPractice}>
                    ↺ Restart
                  </button>
                  <button className="ghost" onClick={restartGuided}>
                    Guided replay
                  </button>
                </>
              )}
            </div>
          )}

          {phase === 'done' && (
            <div className="controls">
              <div className="stars" aria-label={`${stars} of 3 stars`}>
                {[1, 2, 3].map((s) => (
                  <span key={s} className={s <= stars ? 'star on' : 'star'}>
                    ★
                  </span>
                ))}
              </div>
              <button className="primary" onClick={startPractice}>
                Practice again
              </button>
              {hasNext ? (
                <button className="secondary" onClick={onNext}>
                  Next line →
                </button>
              ) : (
                <button className="secondary" onClick={onExit}>
                  Back to all lines
                </button>
              )}
            </div>
          )}

          <div className="moves">
            <div className="moves-head">
              <span>Line</span>
              {bestStars > 0 && <span className="best">best ★{bestStars}</span>}
            </div>
            <ol className="moves-list">
              {pairs.map((p, i) => {
                const wIdx = i * 2
                const bIdx = i * 2 + 1
                return (
                  <li key={p.no}>
                    <span className="no">{p.no}.</span>
                    <span className={`san ${wIdx < ply ? 'on' : ''} ${wIdx === ply - 1 ? 'now' : ''}`}>
                      {p.white}
                    </span>
                    <span className={`san ${bIdx < ply ? 'on' : ''} ${bIdx === ply - 1 ? 'now' : ''}`}>
                      {p.black ?? ''}
                    </span>
                  </li>
                )
              })}
            </ol>
          </div>

          <p className="plan">
            <strong>The idea:</strong> {variation.plan}
          </p>
        </aside>
      </div>
    </div>
  )
}
