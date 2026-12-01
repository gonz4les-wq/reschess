import { VARIATIONS } from '../data/openings'
import { ReschAvatar } from './Coach'

export type Progress = Record<string, { stars: number }>

function preview(moves: string[], plies = 6): string {
  const out: string[] = []
  for (let i = 0; i < Math.min(plies, moves.length); i += 2) {
    out.push(`${i / 2 + 1}.${moves[i]}${moves[i + 1] ? ` ${moves[i + 1]}` : ''}`)
  }
  return out.join(' ') + (moves.length > plies ? ' …' : '')
}

export default function Home({
  progress,
  onStart,
}: {
  progress: Progress
  onStart: (id: string) => void
}) {
  const learned = VARIATIONS.filter((v) => (progress[v.id]?.stars ?? 0) > 0).length
  const totalStars = VARIATIONS.reduce((sum, v) => sum + (progress[v.id]?.stars ?? 0), 0)
  const nextUp = VARIATIONS.find((v) => !progress[v.id]?.stars) ?? VARIATIONS[0]

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">English Opening · 1.c4</span>
          <h1>
            Learn the English.
            <br />
            <span className="gold">One line at a time.</span>
          </h1>
          <p className="lede">
            I play the moves out with arrows and explain the idea behind each one. Then the board is
            yours. Slip up and we rewind to your checkpoint, replay the right moves, and you go
            again — until the line is muscle memory.
          </p>
          <div className="hero-actions">
            <button className="btn-start" onClick={() => onStart(nextUp.id)}>
              Start learning <span aria-hidden="true">→</span>
            </button>
            <div className="hero-stats">
              {VARIATIONS.length} lines · {learned} learned · {totalStars}★
            </div>
          </div>
        </div>
        <div className="hero-coach">
          <ReschAvatar mood="happy" size={168} />
          <div className="hero-bubble">Hi, I'm Resch. Ready for 1.c4?</div>
        </div>
      </section>

      <section className="lines-section">
        <div className="section-head">
          <h2>Your English repertoire</h2>
          <span className="muted">
            {learned}/{VARIATIONS.length} mastered
          </span>
        </div>
        <div className="overall-bar">
          <div style={{ width: `${(learned / VARIATIONS.length) * 100}%` }} />
        </div>
        <div className="lines">
          {VARIATIONS.map((v, i) => {
            const stars = progress[v.id]?.stars ?? 0
            return (
              <button key={v.id} className="line-card" onClick={() => onStart(v.id)}>
                <div className="line-top">
                  <span className="line-index">{String(i + 1).padStart(2, '0')}</span>
                  <span className="eco">{v.eco}</span>
                  <span className={`card-stars ${stars ? 'has' : ''}`}>
                    {stars ? '★'.repeat(stars) : 'new'}
                  </span>
                </div>
                <div className="line-name">{v.name}</div>
                <div className="line-moves">{preview(v.moves)}</div>
                <div className="line-summary">{v.summary}</div>
              </button>
            )
          })}
        </div>
      </section>

      <section className="install-tip">
        <div className="install-icon" aria-hidden="true">
          ♞
        </div>
        <div>
          <strong>Put reschess on your phone</strong>
          <p>
            iPhone: open this page in Safari → Share → <em>Add to Home Screen</em>. Desktop: click
            the install icon in the address bar. It runs full-screen and works offline.
          </p>
        </div>
      </section>

      <footer className="foot">
        Made for <strong>reschess</strong> · Pieces: Cburnett set (CC BY-SA 3.0) · Coach: Resch
      </footer>
    </div>
  )
}
