// Validates every line in the curriculum is legal and that all coach notes point at real plies.
// Run with: npm run check:lines
import { Chess } from 'chess.js'
import { OPENINGS } from '../src/data/openings.ts'

let failures = 0
let checked = 0

for (const opening of OPENINGS) {
  if (opening.comingSoon) continue
  if (opening.variations.length === 0) {
    failures++
    console.error(`✗ ${opening.id}: opening has no lines but is not marked comingSoon`)
    continue
  }

  for (const v of opening.variations) {
    checked++
    const side = v.side ?? opening.side ?? 'w'
    const game = new Chess()
    const played = []
    try {
      for (const san of v.moves) {
        const m = game.move(san)
        played.push(m.san)
      }
    } catch (err) {
      failures++
      console.error(
        `✗ ${v.id}: illegal move "${v.moves[played.length]}" at ply ${played.length} (${played.join(' ')})`,
      )
      console.error(`  ${err.message}`)
      continue
    }

    const badNotes = Object.keys(v.notes)
      .map(Number)
      .filter((i) => !Number.isInteger(i) || i < 0 || i >= v.moves.length)
    if (badNotes.length) {
      failures++
      console.error(`✗ ${v.id}: notes for non-existent plies ${badNotes.join(', ')}`)
    }

    // The student must make the last move so practice ends on their turn.
    const lastPlySide = v.moves.length % 2 === 1 ? 'w' : 'b'
    if (lastPlySide !== side) {
      failures++
      console.error(
        `✗ ${v.id}: line ends on ${lastPlySide === 'w' ? 'White' : 'Black'}'s move but the student plays ${
          side === 'w' ? 'White' : 'Black'
        } (${v.moves.length} plies)`,
      )
    }

    console.log(
      `✓ ${v.id.padEnd(24)} ${side === 'w' ? 'white' : 'black'} ${String(v.moves.length).padStart(2)} plies`,
    )
  }
}

if (failures) {
  console.error(`\n${failures} problem(s) found`)
  process.exit(1)
}
console.log(`\nAll ${checked} lines are legal.`)
