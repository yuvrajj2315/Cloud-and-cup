// Builds a single-file version of the site that opens straight from disk
// (double-click index.html) and also works as static hosting on GitHub Pages.
//
// Steps: vite build --mode standalone, then inline the JS bundle, the CSS and
// the Latin font files into index.html. Images stay as relative files because
// browsers load images from file:// without CORS complaints, while external
// font files would be blocked.
import { execFileSync } from 'node:child_process'
import { cpSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const outDir = join(root, 'dist-standalone')
const stage = join(root, 'standalone')

console.log('• building static bundle (mode: standalone)')
execFileSync('bunx', ['vite', 'build', '--mode', 'standalone', '--outDir', 'dist-standalone', '--emptyOutDir'], {
  cwd: root,
  stdio: 'inherit',
  env: { ...process.env, NODE_ENV: 'production' },
})

const html = readFileSync(join(outDir, 'index.html'), 'utf8')

const read = (url) => readFileSync(join(outDir, url.replace(/^\.\//, '')), 'utf8')

// Map every emitted file by basename: the built CSS may reference fonts with a
// path relative to the stylesheet rather than to the document.
const files = new Map()
const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name)
    if (statSync(path).isDirectory()) walk(path)
    else files.set(name, path)
  }
}
walk(outDir)
const inlineScript = (code) => code.replace(/<\/script/gi, '<\\/script').replace(/<!--/g, '<\\!--')

// 1. JS bundle -> inline module script (inline modules run from file://, they
//    are not fetched, so the file:// CORS block does not apply).
const jsMatch = html.match(/<script type="module"[^>]*src="([^"]+)"[^>]*><\/script>/)
if (!jsMatch) throw new Error('No module script found in the built index.html')
const js = read(jsMatch[1])
const withJs = html.replace(jsMatch[0], () => `<script type="module">\n${inlineScript(js)}\n</script>`)

// 2. Stylesheet -> inline <style>, with latin font files embedded as data URIs.
const cssMatch = withJs.match(/<link rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/)
if (!cssMatch) throw new Error('No stylesheet link found in the built index.html')
let css = read(cssMatch[1])

const faces = css.match(/@font-face\s*\{[^}]*\}/g) ?? []
let dropped = 0
for (const face of faces) {
  const file = face.match(/url\((?:"|')?([^"')]+?\.woff2)(?:"|')?\)/)?.[1]
  const isLatin = file && /latin/i.test(file.split('/').pop())
  if (!isLatin) {
    css = css.replace(face, '')
    dropped += 1
    continue
  }
  const source = files.get(file.split('/').pop())
  if (!source) throw new Error(`Missing font file for ${file}`)
  const data = readFileSync(source).toString('base64')
  css = css.replace(face, face.replace(/url\((?:"|')?[^"')]+?(?:"|')?\)/, `url(data:font/woff2;base64,${data})`))
}

const withCss = withJs.replace(cssMatch[0], () => `<style>\n${css}\n</style>`)

// 3. Relative asset paths in metadata, so og:image resolves locally and on Pages.
const finalHtml = withCss
  .replace(/(content=")\/(?!\/)/g, '$1./')
  .replace(/\n{3,}/g, '\n\n')

// 4. Stage the deliverable: one HTML file plus the image folder and icon.
rmSync(stage, { recursive: true, force: true })
mkdirSync(stage, { recursive: true })
writeFileSync(join(stage, 'index.html'), finalHtml)
cpSync(join(outDir, 'images'), join(stage, 'images'), { recursive: true })
cpSync(join(outDir, 'favicon.svg'), join(stage, 'favicon.svg'))

const leftover = readdirSync(outDir).filter((name) => name === 'assets')
const kb = (n) => `${Math.round(n / 1024)} KB`
console.log(`• inlined JS ${kb(js.length)}, CSS ${kb(css.length)}, dropped ${dropped} non-Latin font faces`)
if (leftover.length) console.log(`• unused build assets kept in ${outDir}/assets`)
console.log(`✓ standalone page written to ${stage}/index.html (${kb(finalHtml.length)})`)
