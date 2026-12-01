import { useMemo } from 'react'

export type ArrowTone = 'demo' | 'last' | 'hint'
export type BoardArrow = { from: string; to: string; tone: ArrowTone }

type Props = {
  fen: string
  selected: string | null
  legalTargets: string[]
  lastMove: { from: string; to: string } | null
  arrow: BoardArrow | null
  hintFrom: string | null
  checkSquare: string | null
  wrong: { from: string; to: string } | null
  interactive: boolean
  onSquare: (square: string) => void
}

const FILES = 'abcdefgh'
const pieceSrc = (code: string) =>
  `${import.meta.env.BASE_URL}pieces/${code[0] === code[0].toLowerCase() ? 'b' : 'w'}${code[1].toUpperCase()}.svg`

function squareToXY(sq: string) {
  const file = FILES.indexOf(sq[0])
  const rank = Number(sq[1])
  return { x: file + 0.5, y: 8 - rank + 0.5 }
}

function arrowGeometry(from: string, to: string) {
  const a = squareToXY(from)
  const b = squareToXY(to)
  const dx = b.x - a.x
  const dy = b.y - a.y
  const len = Math.hypot(dx, dy) || 1
  const ux = dx / len
  const uy = dy / len
  const start = { x: a.x + ux * 0.3, y: a.y + uy * 0.3 }
  const tip = { x: b.x - ux * 0.08, y: b.y - uy * 0.08 }
  const headLen = 0.36
  const headW = 0.4
  const base = { x: tip.x - ux * headLen, y: tip.y - uy * headLen }
  const px = -uy
  const py = ux
  return {
    start,
    tip,
    base,
    wing: [
      { x: base.x + (px * headW) / 2, y: base.y + (py * headW) / 2 },
      { x: base.x - (px * headW) / 2, y: base.y - (py * headW) / 2 },
    ],
  }
}

const TONE_COLOR: Record<ArrowTone, string> = {
  demo: '#f2c14e',
  last: '#f2c14e',
  hint: '#5ecf86',
}

export default function Board({
  fen,
  selected,
  legalTargets,
  lastMove,
  arrow,
  hintFrom,
  checkSquare,
  wrong,
  interactive,
  onSquare,
}: Props) {
  const grid = useMemo(() => {
    const rows = fen.split(' ')[0].split('/')
    return rows.map((row) => {
      const cells: (string | null)[] = []
      for (const ch of row) {
        if (/\d/.test(ch)) {
          for (let i = 0; i < Number(ch); i++) cells.push(null)
        } else cells.push(ch)
      }
      return cells
    })
  }, [fen])

  const geo = arrow ? arrowGeometry(arrow.from, arrow.to) : null
  const targets = new Set(legalTargets)

  return (
    <div className={`board-wrap ${interactive ? 'is-live' : ''}`}>
      <div className="board" role="grid" aria-label="Chess board">
        {grid.map((row, r) =>
          row.map((piece, c) => {
            const sq = `${FILES[c]}${8 - r}`
            const dark = (r + c) % 2 === 1
            const isSelected = selected === sq
            const isTarget = targets.has(sq)
            const cls = ['sq', dark ? 'dark' : 'light']
            if (isSelected) cls.push('selected')
            if (lastMove && (lastMove.from === sq || lastMove.to === sq)) cls.push('last')
            if (hintFrom === sq) cls.push('hint')
            if (checkSquare === sq) cls.push('check')
            if (wrong && (wrong.from === sq || wrong.to === sq)) cls.push('wrong')
            return (
              <button
                key={sq}
                type="button"
                className={cls.join(' ')}
                onClick={() => onSquare(sq)}
                aria-label={`${sq}${piece ? ` ${piece}` : ''}`}
                tabIndex={-1}
              >
                {c === 0 && <span className="coord rank">{8 - r}</span>}
                {r === 7 && <span className="coord file">{FILES[c]}</span>}
                {isTarget && !piece && <span className="dot" />}
                {isTarget && piece && <span className="capture-ring" />}
                {piece && (
                  <img
                    className="piece"
                    src={pieceSrc(piece)}
                    alt=""
                    draggable={false}
                    loading="eager"
                  />
                )}
              </button>
            )
          }),
        )}

        {geo && arrow && (
          <svg className="arrows" viewBox="0 0 8 8" aria-hidden="true">
            <defs>
              <filter id="arrow-glow" x="-40%" y="-40%" width="180%" height="180%">
                <feDropShadow
                  dx="0"
                  dy="0"
                  stdDeviation="0.06"
                  floodColor={TONE_COLOR[arrow.tone]}
                  floodOpacity="0.55"
                />
              </filter>
            </defs>
            <g filter="url(#arrow-glow)" opacity={arrow.tone === 'last' ? 0.55 : 0.95}>
              <line
                x1={geo.start.x}
                y1={geo.start.y}
                x2={geo.base.x}
                y2={geo.base.y}
                stroke={TONE_COLOR[arrow.tone]}
                strokeWidth={arrow.tone === 'last' ? 0.1 : 0.13}
                strokeLinecap="round"
              />
              <polygon
                points={`${geo.tip.x},${geo.tip.y} ${geo.wing[0].x},${geo.wing[0].y} ${geo.wing[1].x},${geo.wing[1].y}`}
                fill={TONE_COLOR[arrow.tone]}
              />
            </g>
          </svg>
        )}
      </div>
    </div>
  )
}
