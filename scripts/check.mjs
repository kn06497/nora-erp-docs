// Comprueba enlaces, anclas, imágenes, igualdad entre idiomas, menú y datos que no deben publicarse.
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative, posix } from 'node:path'

const docs = new URL('../docs/', import.meta.url)
const root = decodeURIComponent(docs.pathname).replace(/^\/([A-Za-z]:)/, '$1')
const walk = (dir) => readdirSync(dir).flatMap((name) => {
  if (name === '.vitepress') return []
  const path = join(dir, name)
  return statSync(path).isDirectory() ? walk(path) : [path]
})
const files = walk(root).map((path) => relative(root, path).replaceAll('\\', '/'))
const pages = files.filter((file) => file.endsWith('.md'))
const errors = []
const read = (file) => readFileSync(join(root, file), 'utf8')

// Mismo cálculo de anclas que VitePress.
const slug = (text) => text.replace(/`|\*\*/g, '').replace(/\[(.+?)\]\(.+?\)/g, '$1').normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
  .replace(/[\u0000-\u001f]/g, '').replace(/[\s~`!@#$%^&*()\-_+=[\]{}|\\;:"'“”‘’<>,.?/]+/g, '-')
  .replace(/-{2,}/g, '-').replace(/^-+|-+$/g, '').replace(/^(\d)/, '_$1').toLowerCase()
const anchors = new Map(pages.map((page) => [
  page, new Set([...read(page).matchAll(/^#{1,6} (.+)$/gm)].map((m) => slug(m[1])))
]))

const spanish = pages.filter((page) => !page.startsWith('en/'))
const english = pages.filter((page) => page.startsWith('en/')).map((page) => page.slice(3))
for (const page of spanish) if (!english.includes(page)) errors.push(`Falta en inglés: ${page}`)
for (const page of english) if (!spanish.includes(page)) errors.push(`Falta en español: ${page}`)

const used = new Set(['logo.webp', 'favicon.png'])
for (const page of pages) {
  const text = read(page)
  const isEnglish = page.startsWith('en/')
  for (const [, alt, src] of text.matchAll(/!\[(.*?)\]\((.+?)\)/g)) {
    const file = src.replace(/^\//, '')
    used.add(file)
    if (!files.includes(`public/${file}`)) errors.push(`${page}: no existe la imagen ${src}`)
    if (!alt) errors.push(`${page}: imagen sin descripción ${src}`)
  }
  const links = [...text.matchAll(/(?<!!)\[[^\]]*\]\((.+?)\)/g), ...text.matchAll(/^\s+link: (.+)$/gm)].map((m) => m[1].trim())
  for (const link of links) {
    if (/^https?:/.test(link)) continue
    const [path, hash] = link.split('#')
    if (path && (path.startsWith('/en') !== isEnglish)) errors.push(`${page}: enlace al otro idioma ${link}`)
    const target = path ? `${posix.normalize(path).replace(/^\/|\/$/g, '')}.md` : page
    if (!anchors.has(target)) errors.push(`${page}: enlace roto ${link}`)
    else if (hash && !anchors.get(target).has(hash)) errors.push(`${page}: ancla inexistente ${link}`)
  }
}
for (const file of files.filter((name) => name.startsWith('public/'))) {
  if (!used.has(file.slice(7))) errors.push(`Imagen sin usar: ${file}`)
}

const menu = readFileSync(join(root, '.vitepress/sections.ts'), 'utf8')
const listed = [...menu.matchAll(/id: '(\w+)'[\s\S]*?pages: \[([\s\S]*?)\n {4}\]/g)]
  .flatMap(([, id, body]) => [...body.matchAll(/slug: '(.+?)'/g)].map((m) => `${id}/${m[1]}.md`))
for (const page of spanish) if (page !== 'index.md' && !listed.includes(page)) errors.push(`Fuera del menú: ${page}`)
for (const page of listed) if (!spanish.includes(page)) errors.push(`El menú apunta a una página inexistente: ${page}`)

// El sitio es público: ninguna dirección privada, ruta de servidor ni clave.
const secret = /\b(?:192\.168|10\.\d{1,3}|172\.(?:1[6-9]|2\d|3[01]))\.\d{1,3}\.\d{1,3}\b|\b127\.0\.0\.1\b|\/(?:srv|etc|var|root|opt|usr)\/|-----BEGIN|\b(?:ghp|sk|xox[bp])[-_][A-Za-z0-9]{10,}/
for (const page of pages) {
  read(page).split('\n').forEach((line, i) => { if (secret.test(line)) errors.push(`${page}:${i + 1}: posible dato privado: ${line.trim().slice(0, 90)}`) })
}

// Tras compilar: VitePress termina sin error aunque una página falle, así que se revisa el resultado.
if (process.argv.includes('--build')) {
  for (const page of pages.filter((name) => !name.endsWith('index.md'))) {
    const title = read(page).match(/^# (.+)$/m)[1].replace(/[`*]/g, '')
    const html = readFileSync(join(root, '.vitepress/dist', page.replace(/md$/, 'html')), 'utf8')
    if (!/<h1[ >]/.test(html)) errors.push(`${page}: no se compiló «${title}»`)
  }
}

if (errors.length) { console.error(errors.join('\n')); process.exit(1) }
console.log(`Correcto: ${pages.length} páginas y ${used.size} imágenes`)
