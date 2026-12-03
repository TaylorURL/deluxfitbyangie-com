/*
 * Puts the home page's first screen into the served document.
 *
 * The entry is a bare shell, so nothing is on screen until the bundle has
 * downloaded, parsed and rendered. The hero is drawn here, in the document
 * itself, with the same markup the HomeView component renders and the copy read
 * from the English content tree, so a reader sees the first screen while the
 * app is still on the wire and the app lands on top of it without a jump. The
 * app replaces the whole root on mount; nothing here survives it.
 *
 * The shell is for the home page in English. Every other path and every other
 * locale gets the bare root it had before rather than a flash of the wrong
 * page. The locale rule is the provider's own: a stored choice first, then the
 * browser's languages.
 *
 * That decision withholds the markup rather than hiding it, and the difference
 * is a download. One document is served for every route, so the hero's
 * photograph is named twice in it — by the preload in the head and by the
 * `img` in the shell — and both are `fetchpriority="high"`. A rule that only
 * sets `display:none` leaves each of them standing: the browser fetches a
 * photograph the page will never show, at the priority of one it will, against
 * the images the route does show. It then hands the app a root to mount into
 * and the element is destroyed mid-flight, which is an aborted image load and
 * is indistinguishable from a broken one. So the shell is parked in a
 * `template`, whose contents fetch nothing until something clones them, and
 * the preload is parked on `data-` attributes; the script below promotes both,
 * together, only on the page they belong to.
 *
 * The markup mirrors HomeView.jsx's hero. A change to that hero's structure or
 * classes belongs here too, or the app will land a few pixels off the shell.
 *
 * The bundle is fetched and run after the first frame rather than before it. A
 * module script is deferred, which only means it waits for the parser: it runs
 * the moment parsing ends, and on a slow phone that moment arrives before the
 * browser has found a frame to paint the shell in. The page then sits blank
 * while the bundle draws over markup nobody has been shown, and the whole
 * download is charged to the first paint. The entry loses its script tag and
 * the chunk graph loses its links in the head; an inline module in its place
 * writes those links and asks for the bundle one frame after the first, which
 * is the first frame the shell can have been painted in and the last one the
 * bundle can hold back.
 *
 * Below all of it, the rules the shell needs go into the document too, so the
 * frame it is painted in owes a stylesheet nothing either.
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

/* The hero's lines and portrait open a little below their resting place and
   rise as the app mounts. The shell holds them at that opening offset, so the
   app's first frame is the shell's last one. Under reduced motion neither
   moves and the shell sits at rest. */
const style =
  '<style>@media (prefers-reduced-motion:no-preference){.df-first-line{transform:translateY(.4em)}.df-first-photo{transform:translateY(20px)}}</style>'

/*
 * The decision, and the half of it that has to be made in the head.
 *
 * The hero's preload is written into `index.html` with its href parked on a
 * `data-` attribute, so the scanner has nothing to act on and the fetch waits
 * on this. On the home page the attributes are handed back — the candidate
 * list and the sizes before the href, or the browser starts choosing from a
 * list it has not been given yet — and the preload runs from the end of the
 * head, a few hundred microseconds of parsing later than it used to and still
 * ahead of everything the body asks for. Anywhere else it never runs at all.
 */
const codes = JSON.stringify(Object.keys(locales))
const guard = `<script>(function(){try{var p=location.pathname.replace(/\\/+$/,"")||"/";var l=null;try{l=localStorage.getItem("deluxfit:locale")}catch(e){}if(!l){var t=navigator.languages&&navigator.languages.length?navigator.languages:[navigator.language];for(var i=0;i<t.length;i++){var b=String(t[i]||"").toLowerCase().split("-")[0];if(${codes}.indexOf(b)>=0){l=b;break}}}if(p!=="/"||(l&&l!=="en")){document.documentElement.classList.add("df-no-first-screen");return}var k=document.querySelector("link[data-df-href]");if(!k)return;var s=k.getAttribute("data-df-imagesrcset");if(s)k.setAttribute("imagesrcset",s);var z=k.getAttribute("data-df-imagesizes");if(z)k.setAttribute("imagesizes",z);k.setAttribute("href",k.getAttribute("data-df-href"))}catch(e){}})()</script>`

/*
 * The other half, beside the markup it governs.
 *
 * The shell is parsed into a `template`, so its photograph is not requested by
 * the act of the document arriving. This runs the instant the parser clears
 * the template — before it has found a frame to paint in, so a home reader
 * still sees the first screen in the first frame — and clones the contents
 * into the root the app will mount over.
 */
const insert = `<script>(function(){try{if(document.documentElement.classList.contains("df-no-first-screen"))return;var t=document.getElementById("df-first-screen-source");var r=document.getElementById("root");if(t&&r)r.appendChild(t.content.cloneNode(true))}catch(e){}})()</script>`

/*
 * The first screen's photograph asks again when its fetch fails, and says so
 * only if it never arrives.
 *
 * `src/utils/images/ImageUtility.js` gives every `img` the app renders a recovery: it asks
 * again, backing off far enough to outlast a connection that is changing
 * rather than dropping a packet, asks on the spot when the connection comes
 * back, and claims the element as it takes it on — which is how the entry
 * document knows to hold the first failure for the page's own console instead
 * of filing it, because what is reported is the outcome and not each ask.
 *
 * The hero in the shell below is the one photograph on the site that is not
 * rendered by the app. It is written into the served document, which is the
 * whole point of it: it is on screen before the bundle has been asked for, it
 * is `eager` and `fetchpriority="high"`, and it is therefore the single image
 * on this site most likely to be in flight at the instant a connection
 * hiccups. It had no recovery and no claim — so nothing asked for it again,
 * and the entry document, finding an `img` that nothing had claimed a task
 * later, filed every one of those failures. That is the same fault #863 was
 * reported for and fixed: that fix landed on `FramedPhoto`, the app's hero,
 * and the report had been coming from this one all along.
 *
 * So it speaks the same protocol, in the same marks on the element, with the
 * same delays. The handler is an attribute written by the parser rather than a
 * listener added afterwards, for the reason the stylesheet's is below: a
 * listener attached by a later script is attached after the request it wants
 * to hear about may already have failed.
 *
 * The app mounting over the shell is what ends this recovery, and it ends it
 * correctly: the element leaves the document, every pending ask stops on its
 * own `isConnected` check, nothing is reported, and the app's own hero carries
 * the same recovery from there with a full budget. The asks only ever run out
 * where the app never arrived at all, and a hero frame left empty with nothing
 * left to ask is exactly the outcome worth filing.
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

/*
 * The chunk graph, declared where the bundle is asked for rather than in the
 * head.
 *
 * A `modulepreload` in the head is a promise the browser keeps immediately, at
 * the same priority as the photograph the first screen is measured by, and the
 * bundle is a good deal larger than the photograph. On a metered connection
 * the two share what there is and the picture arrives when the script is done
 * with the link — which is a second the reader spends looking at a frame that
 * was otherwise ready. Nothing here changes what is fetched or the order the
 * modules run in: the same links are written, one frame after the first, so
 * the graph is still declared in one go and the chunks below the entry are
 * still found without a round trip apiece.
 */
const graph = [...html.matchAll(/^[ \t]*<link rel="modulepreload"[^>]*href="([^"]+)"[^>]*>\n/gm)]
for (const [line] of graph) html = html.replace(line, '')
const chunks = JSON.stringify([src, ...graph.map(([, href]) => href)])

/*
 * The entry is the one chunk nothing in the app can recover, because failing to
 * load it is what stops the app from existing. It fails the same way any other
 * does — a document out of a cache older than the build names a file the deploy
 * has since deleted — and the edge answers a path it has no file for with this
 * same page, which reaches the module loader as HTML. `src/services/routes/ChunkService.js` covers
 * every chunk below this one; this covers this one, on the same terms and with
 * the same key, so between them a reader is reloaded onto the current build
 * once and never twice.
 */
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
 * The rules the shell above needs, written into the page beside it.
 *
 * A browser will not draw a document whose `<link rel="stylesheet">` is still
 * in flight, so the shell — which is otherwise ready the moment the document
 * lands — waits on a round trip and a download before any of it counts, and
 * the hero photograph queues behind that sheet for the bandwidth. The rules
 * its markup uses go into a `<style>` here; the sheet itself is asked for on a
 * media query that matches nothing, which fetches it without holding the
 * paint, and switched on when it arrives. Nothing is dropped from it: what
 * lands late is only what the document has no element for yet.
 *
 * The states the page takes on afterwards are the exception, because none of
 * them is on an element at build time — the theme the root carries, the header
 * once it is scrolled under, a link once it is current, the flat painting a
 * machine with no GPU gets. Every rule keyed on a `data-` or `aria-` attribute
 * rides along regardless. The font faces ride along too, or the preloaded
 * files in the head arrive with nothing naming them and the type is set twice.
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
 * The sheet itself, when it is not there to be switched on.
 *
 * The stylesheet is hashed and every deploy writes a new name and deletes the
 * last one, so a reader holding a document from the previous build asks for a
 * file that has gone — the same window `src/services/routes/ChunkService.js` and the boot script
 * above cover for the modules. The sheet had no cover at all, and it is the
 * worst of the three to lose: the inlined rules above carry the first screen
 * and nothing else, so what the reader is left looking at is the raw document
 * — the skip link visible, the logo at its intrinsic size, every section a
 * bullet list of underlined text — and it stays that way, because a `link`
 * that failed is simply done. Nothing retries it and nothing notices.
 *
 * So the element carries its own `onerror`, written by the parser rather than
 * attached afterwards, because a listener added by a later script is added
 * after the request it wants to hear about may already have failed. One retry
 * answers a request lost on the wire; the sheet that answers it is a plain
 * one, since by then there is no paint left to protect.
 *
 * A SECOND FAILURE IS A FILE THAT HAS GONE, AND WHAT REPLACED IT IS NAMED IN
 * THE CURRENT DOCUMENT — SO FETCH THE DOCUMENT AND READ THE NAME, RATHER THAN
 * RELOADING ONTO IT. This used to reload, on the key and the window the module
 * recovery uses, which cost the reader the page twice over. That allowance is
 * one reload per visit shared by every recovery here, and a deploy deletes
 * every hashed file at once: the chunk that failed a moment earlier has
 * usually spent it already, and the sheet then arrived at a recovery with
 * nothing left to try and left the reader on the raw document — a whole page
 * of unstyled text, with the one fault below filed to say so. That is #1724,
 * reported from `/single-session`, and reproduced here with the allowance
 * spent: 0 rules applied and the `h1` at 24px instead of 66px in Anton.
 *
 * The document is the only thing that knows which sheet exists, and asking for
 * it is one request, `no-store` so the answer cannot be the stale document
 * this is trying to escape. The sheet it names goes in as a plain `link` and
 * the page is styled where it stands — nothing is reloaded, nothing is spent,
 * the reader keeps their place on a client-routed path, and the modules' one
 * reload is still theirs. It needs no storage either, so a privacy mode that
 * refuses `sessionStorage` recovers like any other browser.
 *
 * WHAT IS REPORTED IS THE OUTCOME, NOT EACH ASK — the rule `src/utils/images/ImageUtility.js`
 * already follows for a photograph. An ask that failed and was answered by the
 * next one is not a reader who lost the page, and the reader this covers never
 * sees anything: the sheet switches on and the only trace is a fault filed
 * against a file that is sitting on the deploy answering every request made
 * for it. So the element is marked as one that recovers, which the entry
 * document reads as "hold this for the page's own console", and the one thing
 * said out loud is the outcome the reader actually got — the asking is over,
 * the document has been read, and there is still no sheet on the page. That
 * fault is the whole notice anyone gets of a reader left on the raw document,
 * so it stays exactly as loud as it is, and it now says which of the three
 * ways the recovery ran out.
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

// Beasties stamps the element it treated as the document; the page does not
// need to carry that.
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
