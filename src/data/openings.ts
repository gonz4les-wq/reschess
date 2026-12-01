import { CARO_VARIATIONS } from './caroKann.ts'

export type Side = 'w' | 'b'

export type Variation = {
  id: string
  name: string
  eco: string
  /** Short label for the line list. */
  summary: string
  /** SAN moves, white first (index 0 = white's 1st move). */
  moves: string[]
  /** Coach notes keyed by ply index (0-based). */
  notes: Record<number, string>
  /** Which side the student plays. Defaults to White. */
  side?: Side
}

export const VARIATIONS: Variation[] = [
  {
    id: 'symmetrical-main',
    name: 'Symmetrical Main Line',
    eco: 'A30',
    summary: 'The most common answer. Fianchetto, then hit d4.',
    moves: [
      'c4', 'c5', 'Nc3', 'Nc6', 'g3', 'g6', 'Bg2', 'Bg7',
      'Nf3', 'Nf6', 'd4', 'cxd4', 'Nxd4', 'O-O', 'O-O', 'Nxd4', 'Qxd4',
    ],
    notes: {
      0: '1.c4 grabs space and eyes d5 without blocking your d- or e-pawn.',
      2: 'Nc3 hits d5 twice and develops toward the centre.',
      4: 'g3 prepares Bg2 — the fianchetto bishop is the soul of the English.',
      6: 'Bg2: c4 is protected, the knight is free, d5 is under fire.',
      8: 'Nf3 with one idea: d4.',
      10: 'd4! The classic break — open the centre while your pieces are ready.',
      12: 'Nxd4 puts the knight on a perfect central square.',
      14: 'O-O — king safe, rook connected, d-file yours.',
      16: 'Qxd4 takes over the centre with an open file and a monster on g2.',
    },
  },
  {
    id: 'botvinnik',
    name: 'Botvinnik Setup',
    eco: 'A36',
    summary: 'Big centre with e4 and a kingside build-up.',
    moves: [
      'c4', 'c5', 'Nc3', 'Nc6', 'g3', 'g6', 'Bg2', 'Bg7',
      'e4', 'd6', 'Nge2', 'Nf6', 'd3', 'O-O', 'O-O', 'a6', 'h3',
    ],
    notes: {
      0: '1.c4 — same start, different plan.',
      8: 'e4! A broad pawn centre. You block the bishop but gain space.',
      10: 'Nge2 keeps the f-pawn and the c1 bishop mobile — the point of this line.',
      12: 'd3 supports e4 and opens the bishop.',
      16: 'h3 stops …Ng4 and gives your bishop an outpost on e3. Next: Be3 and f4.',
    },
  },
  {
    id: 'nimzo-english',
    name: 'Nimzo-English',
    eco: 'A17',
    summary: 'Meet …Bb4 with Qc2 and take the queenside.',
    moves: [
      'c4', 'Nf6', 'Nc3', 'e6', 'Nf3', 'Bb4', 'Qc2', 'O-O',
      'a3', 'Bxc3', 'Qxc3', 'b6', 'e3', 'Bb7', 'Be2', 'c5', 'b4',
    ],
    notes: {
      4: 'Nf3 develops and guards e5.',
      5: 'Bb4 pins and pressures e4.',
      6: 'Qc2 defends c3 and e4 and keeps your pawns intact.',
      8: 'a3 puts the question to the bishop at once.',
      10: 'Qxc3 recaptures: healthy structure, queen on the long diagonal.',
      16: 'b4! Hits c5 and opens the queenside. This is the English.',
    },
  },
  {
    id: 'four-knights',
    name: 'Four Knights',
    eco: 'A29',
    summary: 'A reversed Sicilian with an extra tempo.',
    moves: [
      'c4', 'e5', 'Nc3', 'Nc6', 'Nf3', 'Nf6', 'g3', 'd5',
      'cxd5', 'Nxd5', 'Bg2', 'Nb6', 'O-O', 'Be7', 'd3', 'O-O', 'a3',
    ],
    notes: {
      1: 'e5 — the reversed Sicilian. You get the white side, a tempo up.',
      7: 'd5 — Black strikes while your king is uncastled.',
      8: 'Take: keeping the tension helps nobody.',
      10: 'Bg2 hits the d5 knight down the long diagonal.',
      14: 'd3 supports e4 and opens the c1 bishop.',
      16: 'a3 stops …Nb4 and prepares b4.',
    },
  },
  {
    id: 'reversed-dragon',
    name: 'Reversed Dragon',
    eco: 'A29',
    summary: 'Fianchetto first, castle, then squeeze.',
    moves: [
      'c4', 'e5', 'g3', 'Nf6', 'Bg2', 'd5', 'cxd5', 'Nxd5',
      'Nc3', 'Nb6', 'Nf3', 'Nc6', 'O-O', 'Be7', 'd3',
    ],
    notes: {
      2: 'g3 — bishop first. Develop, castle, decide later.',
      5: 'd5 — the thematic Dragon strike.',
      8: 'Nc3 hits d5 with the bishop behind it.',
      14: 'd3: no weaknesses, and the c-file is coming.',
    },
  },
  {
    id: 'anglo-dutch',
    name: 'Anglo-Dutch',
    eco: 'A10',
    summary: '1…f5 — a Dutch a tempo down. Take the light squares.',
    moves: [
      'c4', 'f5', 'Nc3', 'Nf6', 'g3', 'g6', 'Bg2', 'Bg7',
      'd3', 'O-O', 'Nf3', 'd6', 'O-O',
    ],
    notes: {
      1: 'f5 weakens Black\'s king slightly — remember that.',
      8: 'd3 supports e4 and opens the bishop.',
      12: 'O-O: healthy position, and his kingside pawns are long-term targets.',
    },
  },
  {
    id: 'caro-system',
    name: 'Caro-Kann System',
    eco: 'A10',
    summary: '1…c6 2…d5 — you get both long diagonals.',
    moves: [
      'c4', 'c6', 'Nf3', 'd5', 'g3', 'Nf6', 'Bg2', 'Bf5',
      'O-O', 'e6', 'b3', 'Nbd7', 'd3',
    ],
    notes: {
      4: 'g3 aims at d5 and the light squares.',
      10: 'b3 prepares Bb2. Both diagonals yours.',
      12: 'd3: solid everywhere, nothing to attack.',
    },
  },
  {
    id: 'romanishin',
    name: 'Romanishin Gambit',
    eco: 'A13',
    summary: '4…b5!? — take the pawn and stay solid.',
    moves: [
      'c4', 'Nf6', 'Nf3', 'e6', 'g3', 'a6', 'Bg2', 'b5',
      'cxb5', 'axb5', 'Nc3',
    ],
    notes: {
      7: 'b5 — Black offers a pawn to open the b-file.',
      8: 'Take it: the structure stays healthy.',
      10: 'Nc3: a pawn up with a safe position. Just finish development.',
    },
  },
  {
    id: 'agincourt',
    name: 'Agincourt',
    eco: 'A13',
    summary: '1…e6 2…d5 — a Queen\'s Gambit in disguise.',
    moves: [
      'c4', 'e6', 'Nf3', 'd5', 'g3', 'Nf6', 'Bg2', 'Be7',
      'O-O', 'O-O', 'b3', 'c5', 'Nc3',
    ],
    notes: {
      3: 'd5 challenges the centre — decide how you want the game to look.',
      4: 'g3: fianchetto, keep the tension on d5.',
      10: 'b3 — the queenside fianchetto.',
      12: 'Nc3 defends c4. Comfortable either way.',
    },
  },
  {
    id: 'wimpey',
    name: 'Wimpey System',
    eco: 'A13',
    summary: 'Double fianchetto. Almost no theory.',
    moves: [
      'c4', 'e6', 'Nf3', 'd5', 'b3', 'Nf6', 'Bb2', 'c5',
      'e3', 'Nc6', 'Be2',
    ],
    notes: {
      4: 'b3 puts the bishop on the long diagonal before anything else.',
      6: 'Bb2 hits d5 and e5 from a distance.',
      10: 'Be2: both bishops active, king ready. Impossible to hurt.',
    },
  },
  {
    id: 'anglo-gruenfeld',
    name: 'Anglo-Grünfeld',
    eco: 'A16',
    summary: 'Black plays a Grünfeld against you.',
    moves: [
      'c4', 'Nf6', 'Nc3', 'd5', 'cxd5', 'Nxd5', 'g3', 'g6',
      'Bg2', 'Nb6', 'Nf3', 'Bg7', 'O-O', 'Nc6', 'd3',
    ],
    notes: {
      3: 'd5 — Black challenges at once.',
      6: 'g3: the fianchetto hits that knight on d5.',
      14: 'd3 and the d-file will be yours.',
    },
  },
  {
    id: 'kramnik-shirov',
    name: 'Kramnik–Shirov',
    eco: 'A21',
    summary: '1…e5 2…Bb4 — take the bishop pair.',
    moves: [
      'c4', 'e5', 'Nc3', 'Bb4', 'g3', 'Bxc3', 'bxc3', 'd6',
      'Bg2', 'Nf6', 'Nf3', 'O-O', 'O-O',
    ],
    notes: {
      3: 'Bb4 provokes you. Stay calm.',
      4: 'g3 — ignore the provocation and develop.',
      6: 'bxc3: doubled pawns, but the bishop pair and the b-file are worth it.',
      12: 'O-O. Plan: d3, Be3, Nd2, f4 and the b-file.',
    },
  },
  {
    id: 'kid-setup',
    name: "King's Indian Setup",
    eco: 'A10',
    summary: '1…g6 — you get the better centre.',
    moves: [
      'c4', 'g6', 'Nc3', 'Bg7', 'g3', 'd6', 'Bg2', 'e5',
      'd3', 'Nf6', 'Nf3', 'Nc6', 'O-O',
    ],
    notes: {
      1: 'g6 — a King\'s Indian in the making.',
      7: 'e5 claims the centre, as planned.',
      8: 'd3: modest and correct. No target for him.',
      12: 'O-O. Later Rb1, b4 or e4 — an easier game.',
    },
  },
  {
    id: 'mikenas-carls',
    name: 'Mikenas–Carls',
    eco: 'A18',
    summary: '3.e4 — grab the centre and accept the pawn shape.',
    moves: [
      'c4', 'Nf6', 'Nc3', 'e6', 'e4', 'd5', 'e5', 'd4',
      'exf6', 'dxc3', 'bxc3', 'Qxf6', 'Nf3',
    ],
    notes: {
      2: 'Nc3 keeps d5 under control.',
      4: 'e4! The Mikenas–Carls: a big centre at the cost of a messy position.',
      6: 'e5 pushes the knight away.',
      8: 'exf6 wins a piece for now — he takes on c3.',
      10: 'bxc3 keeps the centre and opens the b-file.',
      12: 'Nf3 — develop and castle. You have the bishop pair.',
    },
  },
  {
    id: 'symmetrical-nf6',
    name: 'Symmetrical 2…Nf6',
    eco: 'A30',
    summary: '…Nf6 and …d5 — recapture and squeeze.',
    moves: [
      'c4', 'c5', 'Nc3', 'Nf6', 'g3', 'd5', 'cxd5', 'Nxd5',
      'Bg2', 'Nc7', 'Nf3', 'Nc6', 'O-O', 'e5', 'd3', 'Be7', 'a3',
    ],
    notes: {
      3: 'Nf6 instead of Nc6 — more flexible.',
      5: 'd5 hits your centre immediately.',
      9: 'Nc7 is the retreat; your bishop owns the long diagonal.',
      16: 'a3: space, and b4 to follow.',
    },
  },
  {
    id: 'hedgehog',
    name: 'Symmetrical Hedgehog',
    eco: 'A30',
    summary: 'Black builds a hedgehog. You take the centre.',
    moves: [
      'c4', 'c5', 'Nf3', 'Nf6', 'g3', 'b6', 'Bg2', 'Bb7',
      'O-O', 'e6', 'Nc3', 'Be7', 'd4', 'cxd4', 'Qxd4',
    ],
    notes: {
      2: 'Nf3 first — flexible, and it controls d4 and e5.',
      5: 'b6 signals the hedgehog: pawns on the third rank, pieces behind.',
      12: 'd4! Take the centre before he finishes regrouping.',
      14: 'Qxd4: the queen is active and the d-file is half open.',
    },
  },
  {
    id: 'four-knights-d4',
    name: 'Four Knights · d4',
    eco: 'A28',
    summary: '4.d4 instead of g3 — play it like a Sicilian.',
    moves: [
      'c4', 'e5', 'Nc3', 'Nf6', 'Nf3', 'Nc6', 'd4', 'exd4',
      'Nxd4', 'Bb4', 'Nxc6', 'bxc6', 'g3', 'O-O', 'Bg2', 'd6', 'O-O',
    ],
    notes: {
      6: 'd4 opens the centre while you are better developed.',
      8: 'Nxd4 — centralised, hitting c6 and b5.',
      10: 'Nxc6! Trade before his bishop gets comfortable, and give him doubled c-pawns.',
      12: 'g3 prepares the fianchetto.',
      16: 'O-O: open b-file, bishop on the long diagonal, easy game.',
    },
  },
  {
    id: 'early-d4',
    name: 'Early d4 vs King\'s Indian',
    eco: 'A10',
    summary: '1…g6 2.d4 — take the whole centre.',
    moves: [
      'c4', 'g6', 'd4', 'Bg7', 'Nc3', 'Nf6', 'e4', 'd6',
      'Nf3', 'O-O', 'Be2', 'e5', 'O-O',
    ],
    notes: {
      2: 'd4 — no waiting: occupy the centre.',
      6: 'e4 completes the pawn wall.',
      10: 'Be2 keeps the king safe and the bishop flexible.',
      12: 'O-O: a classical space advantage.',
    },
  },
  {
    id: 'double-fianchetto',
    name: 'Double Fianchetto',
    eco: 'A11',
    summary: '1…c6 — both bishops on the long diagonals.',
    moves: [
      'c4', 'c6', 'Nf3', 'd5', 'b3', 'Nf6', 'Bb2', 'Bf5',
      'g3', 'e6', 'Bg2', 'Be7', 'O-O',
    ],
    notes: {
      4: 'b3 and Bb2 — control the long diagonal.',
      8: 'g3 and Bg2 — now the other one.',
      12: 'O-O: both bishops aimed at his king.',
    },
  },
  {
    id: 'stonewall',
    name: 'Dutch Stonewall',
    eco: 'A10',
    summary: '1…f5 2.g3 — grind the light squares.',
    moves: [
      'c4', 'f5', 'g3', 'Nf6', 'Bg2', 'e6', 'Nf3', 'Be7',
      'O-O', 'O-O', 'b3', 'd5', 'Bb2',
    ],
    notes: {
      2: 'g3 against the Dutch: the bishop is the key piece.',
      6: 'Nf3 controls e5, the square his Stonewall gives up.',
      12: 'Bb2 and the pressure on e5 and d4 begins.',
    },
  },
  {
    id: 'jaenisch',
    name: 'Jaenisch Gambit',
    eco: 'A10',
    summary: '1…b5 — accept and develop quickly.',
    moves: [
      'c4', 'b5', 'cxb5', 'a6', 'bxa6', 'Nxa6', 'Nf3', 'd5',
      'g3', 'Nf6', 'Bg2', 'e6', 'O-O',
    ],
    notes: {
      1: 'b5!? — a pawn offer to open lines.',
      2: 'Take: you get a pawn and a safe structure.',
      4: 'bxa6 — keep taking, it is not a trap.',
      6: 'Nf3 and Bg2: just develop and hold the extra pawn.',
    },
  },
  {
    id: 'anglo-gruenfeld-e4',
    name: 'Anglo-Grünfeld · e4',
    eco: 'A16',
    summary: '3.cxd5 4.e4 — the sharp treatment.',
    moves: [
      'c4', 'Nf6', 'Nc3', 'd5', 'cxd5', 'Nxd5', 'e4', 'Nb6',
      'Nf3', 'Bg4', 'Be2', 'e6', 'O-O',
    ],
    notes: {
      6: 'e4! Grab the centre and hit the knight.',
      7: 'Nb6 retreats — your space is real.',
      9: 'Bg4 pins your knight; Be2 breaks it calmly.',
      12: 'O-O: your centre is bigger and safer.',
    },
  },
]

export const TOTAL_LINES = VARIATIONS.length

export type Opening = {
  id: string
  name: string
  eco: string
  blurb: string
  variations: Variation[]
  /** 'b' for defences you play as Black. */
  side: Side
  comingSoon?: boolean
}

export const OPENINGS: Opening[] = [
  {
    id: 'english',
    name: 'English Opening',
    eco: 'A10–A39',
    blurb: '1.c4 — flexible, positional, and hard to punish.',
    side: 'w',
    variations: VARIATIONS,
  },
  {
    id: 'caro-kann',
    name: 'Caro-Kann Defence',
    eco: 'B10–B19',
    blurb: '1.e4 c6 — the solid reply: …d5 without shutting the bishop in.',
    side: 'b',
    variations: CARO_VARIATIONS,
  },
  // Placeholders — the app is a general trainer, these are next up.
  {
    id: 'italian',
    name: 'Italian Game',
    eco: 'C50–C54',
    blurb: '1.e4 e5 2.Nf3 Nc6 3.Bc4 — clean development, quick attacks.',
    side: 'w',
    variations: [],
    comingSoon: true,
  },
  {
    id: 'sicilian',
    name: 'Sicilian Defence',
    eco: 'B20–B99',
    blurb: '1.e4 c5 — the sharpest answer to 1.e4.',
    side: 'b',
    variations: [],
    comingSoon: true,
  },
  {
    id: 'french',
    name: 'French Defence',
    eco: 'C00–C19',
    blurb: '1.e4 e6 — solid, closed, counter-attacking.',
    side: 'b',
    variations: [],
    comingSoon: true,
  },
  {
    id: 'queens-gambit',
    name: "Queen's Gambit",
    eco: 'D06–D69',
    blurb: '1.d4 d5 2.c4 — classical centre pressure.',
    side: 'w',
    variations: [],
    comingSoon: true,
  },
  {
    id: 'london',
    name: 'London System',
    eco: 'D02',
    blurb: '1.d4 followed by Bf4 — easy plans, few lines.',
    side: 'w',
    variations: [],
    comingSoon: true,
  },
]

export function openingById(id: string): Opening | undefined {
  return OPENINGS.find((o) => o.id === id)
}

export function variationById(id: string): Variation | undefined {
  for (const o of OPENINGS) {
    const v = o.variations.find((x) => x.id === id)
    if (v) return v
  }
  return undefined
}

/** The opening a line belongs to (used for "next line" and numbering). */
export function openingForVariation(id: string): Opening | undefined {
  return OPENINGS.find((o) => o.variations.some((v) => v.id === id))
}

/** Random line, optionally from one opening and never repeating `excludeId`. */
export function randomVariation(openingId?: string, excludeId?: string): Variation {
  const source = openingId
    ? (openingById(openingId)?.variations ?? [])
    : OPENINGS.flatMap((o) => o.variations)
  const pool = (source.length ? source : VARIATIONS).filter((v) => v.id !== excludeId)
  const list = pool.length ? pool : source.length ? source : VARIATIONS
  return list[Math.floor(Math.random() * list.length)]
}
