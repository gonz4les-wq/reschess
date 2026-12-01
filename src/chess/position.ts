import { Chess, type Square } from 'chess.js'

/** Board position after `ply` half-moves of `moves`. Always legal — the lines are validated. */
export function positionAfter(moves: string[], ply: number): Chess {
  const game = new Chess()
  for (let i = 0; i < ply && i < moves.length; i++) {
    game.move(moves[i])
  }
  return game
}

export type MoveInfo = { san: string; from: string; to: string }

/** Details (from/to squares) of the move at index `ply`. */
export function moveAt(moves: string[], ply: number): MoveInfo {
  const game = positionAfter(moves, ply)
  const san = moves[ply]
  const m = game.move(san)
  return { san: m.san, from: m.from, to: m.to }
}

export const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'] as const

export function isSquare(sq: string): sq is Square {
  return /^[a-h][1-8]$/.test(sq)
}

export const PIECE_NAMES: Record<string, string> = {
  p: 'pawn',
  n: 'knight',
  b: 'bishop',
  r: 'rook',
  q: 'queen',
  k: 'king',
}

/** "knight on c3" style description from a SAN move. */
export function describeMove(m: MoveInfo): string {
  if (m.san === 'O-O' || m.san === 'O-O-O') return `castling ${m.san}`
  const letter = m.san[0].toLowerCase()
  const name = PIECE_NAMES[letter] ?? 'pawn'
  return `your ${name} on ${m.from}`
}

/** Human readable move pair list: ["1. c4 c5", "2. Nc3 Nc6", ...] */
export function movePairs(moves: string[]): { no: number; white?: string; black?: string }[] {
  const out: { no: number; white?: string; black?: string }[] = []
  for (let i = 0; i < moves.length; i += 2) {
    out.push({ no: i / 2 + 1, white: moves[i], black: moves[i + 1] })
  }
  return out
}
