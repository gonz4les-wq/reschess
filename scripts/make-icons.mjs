// Generates the favicon and PWA / iOS icons from the king piece artwork.
// Run with: npm run icons
import fs from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const root = process.cwd()
const raw = await fs.readFile(path.join(root, 'public/pieces/staunty/wK.svg'), 'utf8')
const viewBox = /viewBox="([^"]+)"/.exec(raw)?.[1] ?? '0 0 45 45'
const [vx, vy, vw, vh] = viewBox.split(/[\s,]+/).map(Number)
const inner = raw
  .replace(/^[\s\S]*?<svg[^>]*>/, '')
  .replace(/<\/svg>[\s\S]*$/, '')
  .trim()

function icon(size, radius = 0.22) {
  const scale = (size * 0.68) / Math.max(vw, vh)
  const offX = (size - vw * scale) / 2 - vx * scale
  const offY = (size - vh * scale) / 2 - vy * scale
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
  <rect width="${size}" height="${size}" rx="${size * radius}" fill="#2f6fae"/>
  <g transform="translate(${offX},${offY}) scale(${scale})">${inner}</g>
</svg>`
}

const targets = [
  { size: 512, out: 'public/pwa-512x512.png', radius: 0.22 },
  { size: 192, out: 'public/pwa-192x192.png', radius: 0.22 },
  { size: 180, out: 'public/apple-touch-icon.png', radius: 0 },
]

for (const { size, out, radius } of targets) {
  await sharp(Buffer.from(icon(size, radius))).png().toFile(path.join(root, out))
  console.log('wrote', out)
}

await fs.writeFile(path.join(root, 'public/favicon.svg'), icon(48, 0.22))
console.log('wrote public/favicon.svg')
