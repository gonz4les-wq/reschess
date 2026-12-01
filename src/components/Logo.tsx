import { pieceUrl, useSettings } from '../lib/settings'

export default function Logo({ size = 32 }: { size?: number }) {
  const { settings } = useSettings()
  return (
    <span className="logo" style={{ width: size, height: size }} aria-hidden="true">
      <img src={pieceUrl(settings.pieceSet, 'K')} alt="" draggable={false} />
    </span>
  )
}
