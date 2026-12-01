import { useEffect, useMemo, useState, type CSSProperties } from 'react'
import { SPEEDS, pieceUrl, useSettings } from '../lib/settings'

export type ArrowTone = 'move' | 'last' | 'hint' | 'wrong'
export type BoardArrow = { from: string; to: string; tone: ArrowTone }

type Props = {
  fen: string
  selected: string | null
  targets: string[]
  lastMove: { from: string; to: string } | null
  arrow: BoardArrow | null
  checkSquare: string | null
  wrong: { from: string; to: string } | null
  onSquare: (square: string) => void
}

const FILES = 'abcdefgh'


const fileOf = (sq: string) => FILES.indexOf(sq[0])
const rowOf = (sq: string) => 8 - Number(sq[1])

function squareToXY(sq: string) {
  return { x: fileOf(sq) + 0.5, y: rowOf(sq) + 0.5 }
}

function arrowGeometry(from: string, to: string) {
  const a = squareToXY(from)
  const b = squareToXY(to)
  const dx = b.x - a.x
  const dy = b.y - a.y
  const len = Math.hypot(dx, dy) || 1
  const ux = dx / len
  const uy = dy / len
  const start = { x: a.x + ux * 0.34, y: a.y + uy * 0.34 }
  const tip = { x: b.x - ux * 0.06, y: b.y - uy * 0.06 }
  const headLen = 0.3
  const headW = 0.34
  const base = { x: tip.x - ux * headLen, y: tip.y - uy * headLen }
  const px = -uy
  const py = ux
  return {
    start,
    base,
    tip,
    wing: [
      { x: base.x + (px * headW) / 2, y: base.y + (py * headW) / 2 },
      { x: base.x - (px * headW) / 2, y: base.y - (py * headW) / 2 },
    ],
  }
}

const TONE_COLOR: Record<ArrowTone, string> = {
  move: 'var(--arrow)',
  last: '#1f3f5f',
  hint: '#2f9e5f',
  wrong: '#c0504d',
}

export default function Board({
  fen,
  selected,
  targets,
  lastMove,
  arrow,
  checkSquare,
  wrong,
  onSquare,
}: Props) {
  const { settings } = useSettings()
  const pieceSrc = (piece: string) => pieceUrl(settings.pieceSet, piece)

  const grid = useMemo(() => {
    return fen
      .split(' ')[0]
      .split('/')
      .map((row) => {
        const cells: (string | null)[] = []
        for (const ch of row) {
          if (/\d/.test(ch)) for (let i = 0; i < Number(ch); i++) cells.push(null)
          else cells.push(ch)
        }
        return cells
      })
  }, [fen])

  const pieceAt = (sq: string): string | null => grid[rowOf(sq)]?.[fileOf(sq)] ?? null

  /* Slide the moved piece from its old square to the new one. */
  const [slide, setSlide] = useState<{ piece: string; from: string; to: string; n: number } | null>(
    null,
  )

  useEffect(() => {
    if (!lastMove) {
      setSlide(null)
      return
    }
    const piece = pieceAt(lastMove.to)
    if (!piece) {
      setSlide(null)
      return
    }
    setSlide({ piece, from: lastMove.from, to: lastMove.to, n: Date.now() + Math.random() })
    const t = window.setTimeout(() => setSlide(null), SPEEDS[settings.speed].anim + 60)
    return () => window.clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lastMove?.from, lastMove?.to, fen])

  const geo = arrow ? arrowGeometry(arrow.from, arrow.to) : null
  const targetSet = new Set(targets)

  return (
    <div className="board-wrap">
      <div className="board" role="grid" aria-label="Chess board">
        {grid.map((row, r) =>
          row.map((piece, c) => {
            const sq = `${FILES[c]}${8 - r}`
            const dark = (r + c) % 2 === 1
            const cls = ['sq', dark ? 'dark' : 'light']
            if (selected === sq) cls.push('sel')
            if (lastMove && (lastMove.from === sq || lastMove.to === sq)) cls.push('last')
            if (checkSquare === sq) cls.push('check')
            if (wrong && (wrong.from === sq || wrong.to === sq)) cls.push('wrong')
            if (slide && slide.to === sq) cls.push('hide-piece')
            const isTarget = targetSet.has(sq)
            return (
              <button
                key={sq}
                type="button"
                className={cls.join(' ')}
                onClick={() => onSquare(sq)}
                aria-label={`${sq}${piece ? ` ${piece.toUpperCase()}` : ''}`}
                tabIndex={-1}
              >
                {piece && (
                  <img className="piece" src={pieceSrc(piece)} alt="" draggable={false} />
                )}
                {isTarget && !piece && <span className="dot" />}
                {isTarget && piece && <span className="ring" />}
                {c === 0 && <span className="coord rank">{8 - r}</span>}
                {r === 7 && <span className="coord file">{FILES[c]}</span>}
              </button>
            )
          }),
        )}

        {slide && (
          <img
            key={slide.n}
            className="slide-piece"
            src={pieceSrc(slide.piece)}
            alt=""
            draggable={false}
            style={
              {
                '--fx': fileOf(slide.from),
                '--fy': rowOf(slide.from),
                '--tx': fileOf(slide.to),
                '--ty': rowOf(slide.to),
              } as CSSProperties
            }
          />
        )}

        {geo && arrow && (
          <svg className="arrows" viewBox="0 0 8 8" aria-hidden="true">
            <g key={`${arrow.from}-${arrow.to}-${arrow.tone}`} className="arrow-in">
              <line
                x1={geo.start.x}
                y1={geo.start.y}
                x2={geo.base.x}
                y2={geo.base.y}
                stroke={TONE_COLOR[arrow.tone]}
                strokeWidth="0.105"
                strokeLinecap="round"
                opacity="0.92"
              />
              <polygon
                points={`${geo.tip.x},${geo.tip.y} ${geo.wing[0].x},${geo.wing[0].y} ${geo.wing[1].x},${geo.wing[1].y}`}
                fill={TONE_COLOR[arrow.tone]}
                opacity="0.92"
              />
            </g>
          </svg>
        )}
      </div>
    </div>
  )
}
