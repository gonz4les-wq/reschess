// Validates every line in the curriculum is legal and that all coach notes point at real plies.
// Run with: npm run check:lines
import { Chess } from 'chess.js'
import { VARIATIONS } from '../src/data/openings.ts'

let failures = 0

for (const v of VARIATIONS) {
  const game = new Chess()
  const played = []
  try {
    for (const san of v.moves) {
      const m = game.move(san)
      played.push(m.san)
    }
  } catch (err) {
    failures++
    console.error(`✗ ${v.id}: illegal move "${v.moves[played.length]}" at ply ${played.length} (${played.join(' ')})`)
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

  // white must move first and the line should end with white, so practice finishes on your move
  if (v.moves.length % 2 === 0) {
    failures++
    console.error(`✗ ${v.id}: line ends with a black move (${v.moves.length} plies)`)
  }

  console.log(`✓ ${v.id.padEnd(18)} ${String(v.moves.length).padStart(2)} plies  ${played.join(' ')}`)
}

if (failures) {
  console.error(`\n${failures} problem(s) found`)
  process.exit(1)
}
console.log(`\nAll ${VARIATIONS.length} lines are legal.`)
