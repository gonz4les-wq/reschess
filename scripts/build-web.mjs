// Builds the app for hosting at a domain root (Freebuff Sites).
// GitHub Pages uses the default `npm run build` with the /reschess/ base.
process.env.VITE_BASE = '/'

const { build } = await import('vite')
await build()
