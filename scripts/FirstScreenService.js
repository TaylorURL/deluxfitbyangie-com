// Writes every public page into its own file under dist, with its own head and its content already in
// the HTML, so a search engine or a slow phone has the page before the bundle runs. The app then draws
// the same page over it. `404.html` answers unknown addresses, and `app.html` is the empty shell the
// signed-in pages load (see the rewrites in vercel.json).
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import Beasties from 'beasties'
import { createServer } from 'vite'

const distDir = fileURLToPath(new URL('../dist/', import.meta.url))

const server = await createServer({
  mode: 'production',
  server: { middlewareMode: true },
  appType: 'custom',
  logLevel: 'error',
})
let pages
let notFound
let locales
let appTitle
try {
  const renderer = await server.ssrLoadModule('/src/services/rendering/PageRenderService.jsx')
  ;({ pages, notFound } = await renderer.renderPages())
  ;({ LOCALES: locales } = await server.ssrLoadModule('/src/services/language/LocaleService.js'))
  const { default: english } = await server.ssrLoadModule(
    '/src/constants/language/EnglishContentConstants.js'
  )
  appTitle = english.brand.fullName
} finally {
  await server.close()
}

const escape = text =>
  String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')

/* Replaces exactly one match, and stops the build when index.html no longer has it. The replacement
   is a function so a `$` in a price is never read as a pattern. */
function swap(html, pattern, replacement) {
  if (!html.match(pattern)) throw new Error(`dist/index.html carries nothing matching ${pattern}`)
  return html.replace(pattern, () => replacement)
}

const jsonLd = (id, data) =>
  `<script type="application/ld+json" data-jsonld="${id}">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`

/* The drawn page holds its entrance at the first frame, and the app plays it. With reduced motion, or
   with no script to play it, everything stands in its final place. */
const AT_REST =
  '[data-df-drawn] [style*="transform"]{transform:none!important}[data-df-drawn] [style*="opacity:0;"]{opacity:1!important}'
const style =
  `<style>[data-df-drawn] *{animation-play-state:paused!important}.df-other-language #root{visibility:hidden}` +
  `@media (prefers-reduced-motion:reduce){${AT_REST}}</style>` +
  `<noscript><style>${AT_REST}</style></noscript>`

/* The files are in English. A visitor who reads the site in another language gets an empty root, which
   the app fills, so no page shows one language and then the other. */
const codes = JSON.stringify(Object.keys(locales))
const guard = `<script>(function(){try{var l=null;try{l=localStorage.getItem("deluxfit:locale")}catch(e){}if(!l){var t=navigator.languages&&navigator.languages.length?navigator.languages:[navigator.language];for(var i=0;i<t.length;i++){var b=String(t[i]||"").toLowerCase().split("-")[0];if(${codes}.indexOf(b)>=0){l=b;break}}}if(l&&l!=="en")document.documentElement.classList.add("df-other-language")}catch(e){}})()</script>`
const clear = `<script>(function(){var d=document.documentElement;if(!d.classList.contains("df-other-language"))return;document.getElementById("root").textContent="";d.classList.remove("df-other-language")})()</script>`

/* The app's own image retry (ImageUtility.js) is not running yet, so this copies it for the images in
   the file and reports only if one never loads. */
const photoGuard =
  `<script>(function(){` +
  `var DELAYS=[350,1400,5000,15000];var waiting=[];var watching=false;` +
  `function drop(img){var at=waiting.indexOf(img);if(at>=0)waiting.splice(at,1)}` +
  `function askAgain(img){` +
  `if(!img.isConnected||img.dataset.retryFrom===undefined||img.naturalWidth>0){drop(img);return}` +
  `var src=img.dataset.retryFrom,set=img.dataset.retryFromSet;` +
  `img.removeAttribute('srcset');img.removeAttribute('src');` +
  `if(set)img.setAttribute('srcset',set);if(src)img.setAttribute('src',src)}` +
  `function gone(img){if(img.dataset.retryGaveUp!==undefined)return;img.dataset.retryGaveUp='';` +
  `var span=0;for(var i=0;i<DELAYS.length;i++)span+=DELAYS[i];` +
  `console.error('Failed to load img: '+(img.currentSrc||img.dataset.retryFrom||'(no src)')+` +
  `' - still failing after '+(DELAYS.length+1)+' asks over '+Math.round(span/1000)+'s')}` +
  `function watch(){if(watching)return;watching=true;` +
  `window.addEventListener('online',function(){for(var i=waiting.length-1;i>=0;i--){var img=waiting[i];` +
  `if(!img.isConnected||img.naturalWidth>0){waiting.splice(i,1);continue}` +
  `img.dataset.retrySpent='0';delete img.dataset.retryGaveUp;askAgain(img)}})}` +
  `window.__dfPhotoArrived=function(img){if(!img)return;drop(img);` +
  `if(img.dataset.retryFrom===undefined)return;delete img.dataset.retrySpent;` +
  `delete img.dataset.retryGaveUp;delete img.dataset.retryFrom;delete img.dataset.retryFromSet};` +
  `window.__dfPhotoAsk=function(img){if(!img||!img.isConnected)return;` +
  `if(img.dataset.retryFrom===undefined){img.dataset.retryFrom=img.getAttribute('src')||'';` +
  `img.dataset.retryFromSet=img.getAttribute('srcset')||''}` +
  `if(waiting.indexOf(img)<0)waiting.push(img);watch();` +
  `if(navigator.onLine===false)return;` +
  `var spent=Number(img.dataset.retrySpent||0);` +
  `if(spent>=DELAYS.length){gone(img);return}` +
  `img.dataset.retrySpent=String(spent+1);` +
  `setTimeout(function(){askAgain(img)},DELAYS[spent])}})()</script>`

const ROOT = '<div id="root"></div>'

let html = readFileSync(`${distDir}index.html`, 'utf8')
if (!html.includes(ROOT)) throw new Error('dist/index.html carries no empty root')

const entry = html.match(/^[ \t]*<script type="module" crossorigin src="([^"]+)"><\/script>\n/m)
if (!entry) throw new Error('dist/index.html carries no module entry')
const [tag, src] = entry

/* Modulepreload links are written one frame after first paint so they do not compete with the hero photo. */
const graph = [...html.matchAll(/^[ \t]*<link rel="modulepreload"[^>]*href="([^"]+)"[^>]*>\n/gm)]
for (const [line] of graph) html = html.replace(line, '')
const chunks = JSON.stringify([src, ...graph.map(([, href]) => href)])

/* ChunkService.js cannot recover the entry chunk, so this reloads once on the same key when it fails. */
const boot =
  `    <script type="module">requestAnimationFrame(() => requestAnimationFrame(() => {\n` +
  `      for (const href of ${chunks}) {\n` +
  `        const link = document.createElement('link')\n` +
  `        link.rel = 'modulepreload'\n` +
  `        link.crossOrigin = ''\n` +
  `        link.href = href\n` +
  `        document.head.appendChild(link)\n` +
  `      }\n` +
  `      import(${JSON.stringify(src)}).catch(() => {\n` +
  `        try {\n` +
  `          const key = 'deluxfit:chunk-reload'\n` +
  `          const last = Number(sessionStorage.getItem(key)) || 0\n` +
  `          if (Date.now() - last < 30000) return\n` +
  `          sessionStorage.setItem(key, String(Date.now()))\n` +
  `        } catch (ignored) {\n` +
  `          return\n` +
  `        }\n` +
  `        location.reload()\n` +
  `      })\n` +
  `    }))</script>\n`
html = html.replace(tag, boot)

/* A failed stylesheet retries once, then reads the current document for the new hashed name instead of
   reloading, since the one reload per visit may already be spent. */
const sheetGuard =
  `<script>window.__dfStylesheetGone=(function(){` +
  `var asks={};var reading={};var filed={};` +
  `function applied(href){try{var s=document.styleSheets;for(var i=0;i<s.length;i++){` +
  `if(s[i].href!==href)continue;var r=null;try{r=s[i].cssRules}catch(e){return true}` +
  `if(r&&r.length)return true}}catch(e){}return false}` +
  `function gone(href,why){if(filed[href]||applied(href))return;filed[href]=true;` +
  `console.error('Failed to load link: '+href+' - still failing after '+` +
  `((asks[href]||1)-1)+' asks, and '+why)}` +
  `function add(href,fail){var l=document.createElement('link');l.rel='stylesheet';` +
  `l.crossOrigin='';l.setAttribute('data-df-recovers','');l.href=href;` +
  `l.onerror=fail;document.head.appendChild(l)}` +
  `function asText(href,why){fetch(href,{cache:'reload',credentials:'same-origin'})` +
  `.then(function(r){if(!r.ok)throw new Error('HTTP '+r.status);return r.text()})` +
  `.then(function(css){if(!css)throw new Error('empty');if(applied(href))return;` +
  `var s=document.createElement('style');s.setAttribute('data-df-recovers','');` +
  `s.setAttribute('data-df-href',href);s.textContent=css;document.head.appendChild(s)},` +
  `function(){gone(href,why)})}` +
  `function fromCurrentDocument(href){if(reading[href])return;reading[href]=true;` +
  `fetch(location.href,{cache:'no-store',credentials:'same-origin'}).then(function(r){` +
  `if(!r.ok)throw new Error('HTTP '+r.status);return r.text()}).then(function(html){` +
  `var named=new DOMParser().parseFromString(html,'text/html')` +
  `.querySelectorAll('link[rel=stylesheet][href]');var now=null;` +
  `for(var i=0;i<named.length&&!now;i++){` +
  `var u=new URL(named[i].getAttribute('href'),location.href).href;if(u!==href)now=u}` +
  `if(!now)return asText(href,'the current document names the same stylesheet, ` +
  `which could not be read either');` +
  `add(now,function(){asText(now,'the stylesheet the current document names is missing too')})},` +
  `function(){asText(href,'the current document was not fetched and the sheet could not be read')})}` +
  `return function(link){var href=link.href;var n=asks[href]=(asks[href]||0)+1;` +
  `if(applied(href))return;if(n>2)return fromCurrentDocument(href);` +
  `setTimeout(function(){add(href,function(){window.__dfStylesheetGone(this)})},n*600)}})()</script>`

const SHEET = /<link rel="stylesheet"[^>]*>/
const PROGRAMS = /<script type="application\/ld\+json" data-jsonld="programs">([\s\S]*?)<\/script>/
const programs = JSON.parse(html.match(PROGRAMS)[1]).itemListElement.map(({ item }) => item)

/* Each page's program is described on that page; the home page lists all four. */
function programFor({ path, head }) {
  if (path === '/') return null
  const program = programs.find(({ url }) => url === head.canonical)
  return program ? { '@context': 'https://schema.org', ...program } : null
}

function withHead(page) {
  const { title, description, canonical, robots, breadcrumb } = page.head
  let out = html
  out = swap(out, /<title>[^<]*<\/title>/, `<title>${escape(title)}</title>`)
  const metas = [
    ['name', 'description', description],
    ['name', 'robots', robots],
    ['property', 'og:title', title],
    ['property', 'og:description', description],
    ['property', 'og:url', canonical],
    ['name', 'twitter:title', title],
    ['name', 'twitter:description', description],
  ]
  for (const [attribute, name, content] of metas) {
    out = swap(
      out,
      new RegExp(`<meta\\s+${attribute}="${name}"\\s+content="[^"]*"\\s*/?>`),
      `<meta ${attribute}="${name}" content="${escape(content)}">`
    )
  }
  out = swap(
    out,
    /<link rel="canonical"[^>]*>/,
    `<link rel="canonical" href="${escape(canonical)}">`
  )
  if (page.path !== '/') {
    const program = programFor(page)
    const described = [
      program && jsonLd('program', program),
      breadcrumb && jsonLd('breadcrumb', breadcrumb),
    ]
    out = swap(out, PROGRAMS, described.filter(Boolean).join(''))
  }
  return out
}

/* React writes its preloads at the top of the page. Only the main photo's is worth having, and it
   belongs in the head, ahead of the fonts. */
function splitPreloads(markup) {
  const links = []
  const body = markup.replace(/<link rel="preload" as="image"[^>]*>/g, link => {
    if (/fetchpriority="high"/i.test(link)) links.push(link)
    return ''
  })
  return { body, preloads: links.join('') }
}

async function writePage(file, page) {
  if (!/<h1[\s>]/.test(page.html)) throw new Error(`${page.path} was drawn without its heading`)
  const { body, preloads } = splitPreloads(page.html)
  const drawn = body
    .replace('<div ', '<div data-df-drawn ')
    .replace(
      /<img /g,
      '<img onerror="window.__dfPhotoAsk(this)" onload="window.__dfPhotoArrived(this)" '
    )
  let out = withHead(page)
  out = swap(out, ROOT, `${photoGuard}<div id="root">${drawn}</div>${clear}`)
  out = swap(out, '</head>', `${style}${guard}</head>`)
  out = swap(out, /<link\s+rel="preload"\s+as="font"/, `${preloads}<link rel="preload" as="font"`)

  /* Inlines the page's rules so the first frame does not wait on the stylesheet. Rules on data- and
     aria- attributes and the font faces go too, since the app sets those after this runs. */
  out = await new Beasties({
    path: distDir,
    publicPath: '/',
    preload: 'media',
    pruneSource: false,
    inlineFonts: true,
    preloadFonts: false,
    allowRules: [/\[(data|aria)-/],
    reduceInlineStyles: false,
    mergeStylesheets: false,
    logLevel: 'silent',
  }).process(out)
  // Beasties adds this marker to the element it treats as the document; the page does not need it.
  out = out.replace(' data-beasties-container', '')
  if (!/<link rel="stylesheet"[^>]*media="print"/.test(out))
    throw new Error(`${file} carries no deferred stylesheet to cover`)
  writeFileSync(`${distDir}${file}`, guardSheet(out))
}

function guardSheet(out) {
  const [sheet] = out.match(SHEET)
  const guarded = `${sheet.slice(0, -1)} data-df-recovers onerror="window.__dfStylesheetGone(this)">`
  return swap(out, SHEET, sheetGuard + guarded)
}

/* Neither file is a page of its own, so neither names an address for itself. */
const withoutAddress = out =>
  out.replace(/<link rel="canonical"[^>]*>/, '').replace(/<meta property="og:url"[^>]*>/, '')

for (const page of pages) {
  const folder = page.path === '/' ? '' : `${page.path.slice(1)}/`
  mkdirSync(`${distDir}${folder}`, { recursive: true })
  await writePage(`${folder}index.html`, page)
}

await writePage('404.html', notFound)
writeFileSync(`${distDir}404.html`, withoutAddress(readFileSync(`${distDir}404.html`, 'utf8')))

let shell = html
shell = swap(shell, /<title>[^<]*<\/title>/, `<title>${escape(appTitle)}</title>`)
shell = swap(shell, /<meta\s+name="robots"[^>]*>/, '<meta name="robots" content="noindex">')
shell = swap(shell, PROGRAMS, '')
writeFileSync(`${distDir}app.html`, guardSheet(withoutAddress(shell)))
