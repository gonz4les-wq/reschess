import { useMemo } from 'react'
import { OPENINGS, openingForVariation } from '../data/openings'
import { HOME_GREETINGS, pick } from '../data/coachLines'
import { CoachAvatar } from './Resch'
import GearIcon from './GearIcon'
import Logo from './Logo'
import { starsFor, type Progress } from '../lib/progress'

export default function Home({
  progress,
  onContinue,
  onTrain,
  onRandom,
  onSettings,
}: {
  progress: Progress
  onContinue: () => void
  onTrain: () => void
  onRandom: () => void
  onSettings: () => void
}) {
  const greeting = useMemo(() => pick(HOME_GREETINGS), [])
  const lines = OPENINGS.flatMap((o) => o.variations)
  const learned = lines.filter((v) => starsFor(progress, v.id) > 0).length
  const nextUp = lines.find((v) => !starsFor(progress, v.id)) ?? lines[0]
  const owner = openingForVariation(nextUp.id)
  const nextIndex = (owner?.variations.findIndex((v) => v.id === nextUp.id) ?? 0) + 1

  return (
    <div className="page">
      <header className="home-top">
        <div className="brand">
          <Logo size={34} />
          <div className="brand-text">
            <strong>reschess</strong>
            <span>Chess trainer</span>
          </div>
        </div>
        <div className="head-actions">
          <button className="gear" onClick={onSettings} aria-label="Settings">
            <GearIcon />
          </button>
        </div>
      </header>

      <section className="hero">
        <CoachAvatar size={40} />
        <p key={greeting}>
          {greeting}
        </p>
      </section>

      <button className="continue" onClick={onContinue}>
        <span className="continue-kicker">Continue</span>
        <span className="continue-title">{nextUp.name}</span>
        <span className="continue-sub">
          {owner?.name} · line {nextIndex} of {owner?.variations.length ?? 0}
        </span>
        <span className="continue-go" aria-hidden="true">
          →
        </span>
      </button>

      <div className="cta-row two">
        <button className="btn secondary" onClick={onTrain}>
          Train
        </button>
        <button className="btn ghost" onClick={onRandom}>
          Random
        </button>
      </div>

      <div className="meter">
        <div className="meter-bar">
          <div style={{ width: `${(learned / lines.length) * 100}%` }} />
        </div>
        <p>
          {learned} of {lines.length} lines mastered · {OPENINGS.filter((o) => !o.comingSoon).length}{' '}
          openings
        </p>
      </div>
    </div>
  )
}
