import { createPortal } from 'react-dom'
import {
  ARROWS,
  BOARDS,
  COACH_STYLES,
  MOTIONS,
  PIECE_SETS,
  SPEEDS,
  pieceUrl,
  useSettings,
  type ArrowColor,
  type BoardTheme,
  type CoachStyle,
  type Motion,
  type PieceSet,
  type Speed,
} from '../lib/settings'

export default function Settings({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { settings, update } = useSettings()
  if (!open) return null

  return createPortal(
    <div className="sheet-backdrop" onClick={onClose}>
      <div className="sheet" onClick={(e) => e.stopPropagation()} role="dialog" aria-label="Settings">
        <div className="sheet-grab" />
        <div className="sheet-head">
          <strong>Settings</strong>
          <button className="btn ghost small" onClick={onClose}>
            Done
          </button>
        </div>

        <section className="setting">
          <h3>Pieces</h3>
          <div className="chips">
            {PIECE_SETS.map((p) => (
              <button
                key={p.id}
                className={settings.pieceSet === p.id ? 'chip on' : 'chip'}
                onClick={() => update({ pieceSet: p.id as PieceSet })}
              >
                <img src={pieceUrl(p.id, 'N')} alt="" draggable={false} />
                <span>{p.label}</span>
              </button>
            ))}
          </div>
        </section>

        <section className="setting">
          <h3>Board</h3>
          <div className="chips">
            {(Object.keys(BOARDS) as BoardTheme[]).map((id) => (
              <button
                key={id}
                className={settings.board === id ? 'chip on' : 'chip'}
                onClick={() => update({ board: id })}
              >
                <span
                  className="swatch"
                  style={{
                    background: `linear-gradient(135deg, ${BOARDS[id].light} 0 50%, ${BOARDS[id].dark} 50% 100%)`,
                  }}
                />
                <span>{BOARDS[id].label}</span>
              </button>
            ))}
          </div>
        </section>

        <section className="setting">
          <h3>Arrow</h3>
          <div className="chips">
            {(Object.keys(ARROWS) as ArrowColor[]).map((id) => (
              <button
                key={id}
                className={settings.arrow === id ? 'chip on' : 'chip'}
                onClick={() => update({ arrow: id })}
                aria-label={ARROWS[id].label}
              >
                <span className="dot-color" style={{ background: ARROWS[id].color }} />
                <span>{ARROWS[id].label}</span>
              </button>
            ))}
          </div>
        </section>

        <section className="setting">
          <h3>Pace</h3>
          <div className="chips">
            {(Object.keys(SPEEDS) as Speed[]).map((id) => (
              <button
                key={id}
                className={settings.speed === id ? 'chip on' : 'chip'}
                onClick={() => update({ speed: id })}
              >
                <span>{SPEEDS[id].label}</span>
              </button>
            ))}
          </div>
        </section>

        <section className="setting">
          <h3>Motion</h3>
          <div className="chips">
            {MOTIONS.map((m) => (
              <button
                key={m.id}
                className={settings.motion === m.id ? 'chip on' : 'chip'}
                onClick={() => update({ motion: m.id as Motion })}
              >
                <span>{m.label}</span>
              </button>
            ))}
          </div>
          <p className="setting-note">Off stops pieces sliding and removes the fade-ins.</p>
        </section>

        <section className="setting">
          <h3>Coach</h3>
          <div className="chips">
            {COACH_STYLES.map((c) => (
              <button
                key={c.id}
                className={settings.coach === c.id ? 'chip on' : 'chip'}
                onClick={() => update({ coach: c.id as CoachStyle })}
              >
                <span>{c.label}</span>
              </button>
            ))}
          </div>
          <p className="setting-note">
            Brief: only the move. Chatty: the full explanation plus a nudge.
          </p>
        </section>
      </div>
    </div>,
    document.body,
  )
}
