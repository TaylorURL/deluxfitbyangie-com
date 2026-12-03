/*
 * Writes the home page's first screen into the served HTML so it shows before the bundle runs.
 * It lives in a template and runs only on the English home page, so other pages fetch none of its images.
 * The markup mirrors HomeView.jsx's hero; change both together or the app lands a few pixels off.
 */
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import Beasties from 'beasties'
import { createServer } from 'vite'

const distDir = fileURLToPath(new URL('../dist/', import.meta.url))
const dist = fileURLToPath(new URL('../dist/index.html', import.meta.url))

const server = await createServer({
  server: { middlewareMode: true },
  appType: 'custom',
  logLevel: 'error',
})
let hero
let locales
try {
  ;({
    default: {
      home: { hero },
    },
  } = await server.ssrLoadModule('/src/constants/language/EnglishContentConstants.js'))
  ;({ LOCALES: locales } = await server.ssrLoadModule('/src/services/language/LocaleService.js'))
} finally {
  await server.close()
}

const escape = text =>
  String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')

const BUTTON =
  'group relative inline-flex select-none items-center justify-center gap-2 rounded-df-sm text-center font-700 uppercase tracking-[0.1em] transition-[background-color,color,border-color,box-shadow] duration-df-fast ease-df-out disabled:pointer-events-none disabled:opacity-45 h-df-control-lg px-7 text-[13px] w-full sm:w-auto'
const PRIMARY = `${BUTTON} border border-df-accent-deep bg-df-accent text-df-on-accent shadow-df-key hover:bg-df-accent-deep hover:shadow-df-key-soft`
const SECONDARY = `${BUTTON} border border-df-border-strong bg-df-surface-2 text-df-text shadow-df-key-soft hover:border-df-border-hover hover:bg-df-surface-3`
const ARROW =
  '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="h-4 w-4" aria-hidden="true"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>'

const last = hero.headline.length - 1
const lines = hero.headline
  .map(
    (line, index) =>
      `${index > 0 ? ' ' : ''}<span class="block df-first-line${
        index === last ? ' text-df-accent-bright' : ''
      }">${escape(line)}</span>`
  )
  .join('')

const badge = `<span class="inline-flex items-center gap-3 text-[11px] font-700 uppercase tracking-[0.22em] text-df-accent-bright"><span class="h-px w-7 bg-df-accent" aria-hidden="true"></span><span class="inline-block">${escape(hero.badge)}</span></span>`

const photo = `<figure class="relative overflow-hidden rounded-df-lg border border-df-border-strong bg-df-surface aspect-[4/5]"><img src="/brand/studio-portrait-dumbbells.webp" srcset="/brand/studio-portrait-dumbbells-480.webp 480w, /brand/studio-portrait-dumbbells-800.webp 800w, /brand/studio-portrait-dumbbells-1200.webp 1200w, /brand/studio-portrait-dumbbells.webp 1600w" sizes="(min-width: 640px) 18rem, 15rem" width="1600" height="2240" alt="${escape(hero.imageAlt)}" loading="eager" fetchpriority="high" decoding="sync" onerror="window.__dfPhotoAsk(this)" onload="window.__dfPhotoArrived(this)" class="absolute inset-0 h-full w-full object-cover"><div aria-hidden="true" class="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_60%_at_70%_15%,var(--df-accent-wash),transparent_70%)] mix-blend-overlay"></div><div aria-hidden="true" class="pointer-events-none absolute inset-0 rounded-df-lg ring-1 ring-inset ring-df-glass-border"></div></figure>`

const shell = `<div id="df-first-screen" class="min-h-dvh"><div class="flex min-h-dvh flex-col"><main class="min-h-dvh flex-1"><section id="top" data-theme="dark" class="relative isolate overflow-hidden bg-df-bg text-df-text"><div aria-hidden="true" class="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(55%_45%_at_80%_5%,var(--df-accent-wash-soft),transparent_60%)]"></div><div class="mx-auto w-full px-5 sm:px-6 lg:px-8 max-w-6xl pb-12 pt-[calc(var(--df-header-height)+1.5rem)] sm:pb-16 lg:pb-20"><div class="grid items-end gap-10 lg:grid-cols-[1.45fr_1fr] lg:gap-14"><div class="min-w-0">${badge}<h1 class="font-400 mt-6 pb-[0.14em] font-display text-[clamp(2.75rem,10vw,6.5rem)] uppercase leading-[0.86] tracking-[-0.015em] text-df-text sm:mt-8">${lines}</h1><p class="mt-6 max-w-xl text-base leading-relaxed text-df-text-muted sm:mt-8 sm:text-lg">${escape(hero.subhead)}</p><div class="mt-6 flex w-full flex-col gap-3 sm:mt-8 sm:w-auto sm:flex-row"><a href="${escape(hero.primaryCtaHref)}" class="${PRIMARY}">${escape(hero.primaryCta)}${ARROW}</a><a href="${escape(hero.secondaryCtaHref)}" class="${SECONDARY}">${escape(hero.secondaryCta)}</a></div></div><div class="relative mx-auto w-full max-w-[15rem] sm:max-w-[18rem] lg:mx-0 lg:justify-self-end df-first-photo">${photo}</div></div></div></section></main></div></div>`

/* The shell holds the hero at the app's opening offset so the app's first frame matches it. */
const style =
  '<style>@media (prefers-reduced-motion:no-preference){.df-first-line{transform:translateY(.4em)}.df-first-photo{transform:translateY(20px)}}</style>'

/* Runs in the head: restores the hero preload on the home page only, srcset and sizes before href. */
const codes = JSON.stringify(Object.keys(locales))
const guard = `<script>(function(){try{var p=location.pathname.replace(/\\/+$/,"")||"/";var l=null;try{l=localStorage.getItem("deluxfit:locale")}catch(e){}if(!l){var t=navigator.languages&&navigator.languages.length?navigator.languages:[navigator.language];for(var i=0;i<t.length;i++){var b=String(t[i]||"").toLowerCase().split("-")[0];if(${codes}.indexOf(b)>=0){l=b;break}}}if(p!=="/"||(l&&l!=="en")){document.documentElement.classList.add("df-no-first-screen");return}var k=document.querySelector("link[data-df-href]");if(!k)return;var s=k.getAttribute("data-df-imagesrcset");if(s)k.setAttribute("imagesrcset",s);var z=k.getAttribute("data-df-imagesizes");if(z)k.setAttribute("imagesizes",z);k.setAttribute("href",k.getAttribute("data-df-href"))}catch(e){}})()</script>`

/* Clones the template into the root as soon as it is parsed, so the first frame shows it. */
const insert = `<script>(function(){try{if(document.documentElement.classList.contains("df-no-first-screen"))return;var t=document.getElementById("df-first-screen-source");var r=document.getElementById("root");if(t&&r)r.appendChild(t.content.cloneNode(true))}catch(e){}})()</script>`

/*
 * The shell's hero is the one image the app does not render, so it copies ImageUtility.js's retry
 * as an onerror attribute and reports only if the image never loads.
 */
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

let html = readFileSync(dist, 'utf8')
if (!html.includes('<div id="root"></div>'))
  throw new Error('dist/index.html carries no empty root')
if (!html.includes('data-df-href='))
  throw new Error('dist/index.html carries no parked hero preload for the guard to hand back')
html = html.replace(
  '<div id="root"></div>',
  `${photoGuard}<template id="df-first-screen-source">${shell}</template><div id="root"></div>${insert}`
)
html = html.replace('</head>', `${style}${guard}</head>`)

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

/*
 * Inlines the rules the shell needs so the first frame does not wait on the stylesheet.
 * Rules on data- and aria- attributes and the font faces go too, since nothing in the build matches them yet.
 */
const inlined = await new Beasties({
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
}).process(html)

/*
 * A failed stylesheet retries once, then reads the current document for the new hashed name instead of
 * reloading, since the one reload per visit may already be spent. It reports only when that runs out.
 */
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

// Beasties adds this marker to the element it treats as the document; the page does not need it.
let out = inlined.replace(' data-beasties-container', '')

const sheet = out.match(/<link rel="stylesheet"[^>]*media="print" onload="this\.media='all'">/)
if (!sheet) throw new Error('dist/index.html carries no deferred stylesheet to cover')
out = out.replace(
  sheet[0],
  sheetGuard +
    sheet[0].slice(0, -1) +
    ' data-df-recovers onerror="window.__dfStylesheetGone(this)">'
)

writeFileSync(dist, out)
