// Generates the PWA / iOS icons from the knight artwork.
// Run with: npm run icons
import fs from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const root = process.cwd()
const knightRaw = await fs.readFile(path.join(root, 'public/pieces/wN.svg'), 'utf8')
const inner = knightRaw
  .replace(/^[\s\S]*?<svg[^>]*>/, '')
  .replace(/<\/svg>[\s\S]*$/, '')
  .trim()

function icon(size) {
  const scale = (size * 0.6) / 45
  const off = (size - 45 * scale) / 2
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#1c1c28"/>
      <stop offset="0.55" stop-color="#0c0c12"/>
      <stop offset="1" stop-color="#05050a"/>
    </linearGradient>
    <radialGradient id="glow" cx="0.5" cy="0.45" r="0.6">
      <stop offset="0" stop-color="#f2c14e" stop-opacity="0.34"/>
      <stop offset="1" stop-color="#f2c14e" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="${size}" height="${size}" rx="${size * 0.22}" fill="url(#bg)"/>
  <rect width="${size}" height="${size}" rx="${size * 0.22}" fill="url(#glow)"/>
  <rect x="${size * 0.045}" y="${size * 0.045}" width="${size * 0.91}" height="${size * 0.91}" rx="${size * 0.19}" fill="none" stroke="#f2c14e" stroke-opacity="0.5" stroke-width="${size * 0.008}"/>
  <g transform="translate(${off},${off}) scale(${scale})">${inner}</g>
</svg>`
}

const targets = [
  { size: 512, out: 'public/pwa-512x512.png' },
  { size: 192, out: 'public/pwa-192x192.png' },
  { size: 180, out: 'public/apple-touch-icon.png' },
]

for (const { size, out } of targets) {
  const buf = Buffer.from(icon(size))
  await sharp(buf).png().toFile(path.join(root, out))
  console.log('wrote', out)
}
