import { OPENINGS, openingById } from '../data/openings'
import { starsFor, type Progress } from '../lib/progress'
import GearIcon from './GearIcon'
import Logo from './Logo'

type Props = {
  progress: Progress
  openingId: string | null
  onOpen: (id: string) => void
  onBack: () => void
  onLearnLine: (id: string) => void
  onTrain: (id: string) => void
  onPlay: (id: string) => void
  onSettings: () => void
}

export default function Openings({
  progress,
  openingId,
  onOpen,
  onBack,
  onLearnLine,
  onTrain,
  onPlay,
  onSettings,
}: Props) {
  const opening = openingId ? openingById(openingId) : undefined

  if (!opening) {
    return (
      <div className="page">
        <header className="home-top">
          <div className="brand">
            <Logo size={34} />
            <div className="brand-text">
              <strong>Openings</strong>
              <span>Pick one to learn</span>
            </div>
          </div>
          <button className="gear" onClick={onSettings} aria-label="Settings">
            <GearIcon />
          </button>
        </header>

        <div className="opening-grid">
          {OPENINGS.map((o) => {
            const total = o.variations.length
            const learnt = o.variations.filter((v) => starsFor(progress, v.id) > 0).length
            const next = o.variations.find((v) => !starsFor(progress, v.id))
            const pct = total ? (learnt / total) * 100 : 0

            if (o.comingSoon || total === 0) {
              return (
                <div key={o.id} className="opening-card soon">
                  <span className="opening-badge muted">
                    <img
                      src={`${import.meta.env.BASE_URL}pieces/staunty/bK.svg`}
                      alt=""
                      draggable={false}
                    />
                  </span>
                  <span className="opening-name">{o.name}</span>
                  <span className="opening-blurb">{o.blurb}</span>
                  <span className="opening-next">Coming soon</span>
                </div>
              )
            }

            return (
              <button key={o.id} className="opening-card" onClick={() => onOpen(o.id)}>
                <span className="opening-badge">
                  <img
                    src={`${import.meta.env.BASE_URL}pieces/staunty/wK.svg`}
                    alt=""
                    draggable={false}
                  />
                </span>
                <span className="opening-name">{o.name}</span>
                <span className="opening-blurb">{o.blurb}</span>
                <span className="opening-progress">
                  <span className="meter-bar small">
                    <span style={{ width: `${pct}%` }} />
                  </span>
                  <span className="opening-meta">
                    {learnt}/{total}
                  </span>
                </span>
                <span className="opening-next">
                  {next ? `Next: ${next.name}` : 'All lines mastered'}
                </span>
              </button>
            )
          })}
        </div>
      </div>
    )
  }

  const total = opening.variations.length
  const learnt = opening.variations.filter((v) => starsFor(progress, v.id) > 0).length
  const next = opening.variations.find((v) => !starsFor(progress, v.id)) ?? opening.variations[0]
  const nextIndex = opening.variations.findIndex((v) => v.id === next.id) + 1

  return (
    <div className="page">
      <header className="detail-head">
        <button className="back" onClick={onBack} aria-label="Back to openings">
          ←
        </button>
        <div className="bar-title">
          <strong>{opening.name}</strong>
          <span>{opening.eco}</span>
        </div>
      </header>

      <p className="detail-blurb">{opening.blurb}</p>

      <div className="detail-progress">
        <div className="meter-bar">
          <div style={{ width: `${total ? (learnt / total) * 100 : 0}%` }} />
        </div>
        <span>
          {learnt}/{total} lines · next: {next.name} (line {nextIndex})
        </span>
      </div>

      <div className="cta-row two">
        <button className="btn primary" onClick={() => onTrain(opening.id)}>
          Train
        </button>
        <button className="btn secondary" onClick={() => onPlay(opening.id)}>
          Play
        </button>
      </div>

      <div className="list">
        {opening.variations.map((v, i) => {
          const stars = starsFor(progress, v.id)
          return (
            <button
              key={v.id}
              className="row"
              onClick={() => onLearnLine(v.id)}
              style={{ animationDelay: `${Math.min(i * 18, 260)}ms` }}
            >
              <span className="row-no">{String(i + 1).padStart(2, '0')}</span>
              <span className="row-name">{v.name}</span>
              {stars > 0 ? (
                <span className="row-done" aria-label={`${stars} stars`}>
                  {'★'.repeat(stars)}
                </span>
              ) : (
                <span className="row-new" />
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}
