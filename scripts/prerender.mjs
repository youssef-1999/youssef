// Writes the rendered page into dist/index.html so search engines, link previews, and
// slow connections get the full content without waiting for JavaScript.
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const outDir = process.argv[2] || 'dist'
const entry = path.resolve('node_modules/.prerender/entry-server.js')
const { render } = await import(pathToFileURL(entry).href)

const file = path.join(outDir, 'index.html')
const html = fs.readFileSync(file, 'utf8')
const marker = '<div id="root"></div>'
if (!html.includes(marker)) throw new Error(`${file}: ${marker} not found`)

fs.writeFileSync(file, html.replace(marker, () => `<div id="root">${render()}</div>`))
console.log(`Prerendered ${file}`)
