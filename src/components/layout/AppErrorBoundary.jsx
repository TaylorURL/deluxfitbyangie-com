import { Component } from 'react'
import { Button } from '@deluxfit/ds'
import { isChunkLoadError, reloadForCurrentBuild } from '@/services/routes/ChunkService'

/*
 * Catches a render error so the page isn't left blank. It's mainly for a chunk
 * removed by a newer deploy: it reloads onto the current build, and draws a
 * fallback only if it can't. It sits above the language provider, so its two
 * strings are picked by the document's language instead of the content files.
 */

const COPY = {
  en: {
    heading: 'Something went wrong',
    body: 'This page did not finish loading.',
    action: 'Reload the Page',
  },
  es: {
    heading: 'Algo salió mal',
    body: 'Esta página no terminó de cargarse.',
    action: 'Recargar la Página',
  },
}

function copyForDocument() {
  if (typeof document === 'undefined') return COPY.en
  const lang = String(document.documentElement.lang || 'en')
    .toLowerCase()
    .split('-')[0]
  return COPY[lang] ?? COPY.en
}

export default class AppErrorBoundary extends Component {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch(error) {
    /*
     * A missing chunk is the one error that can be fixed by reloading, so it
     * doesn't draw. `reloadForCurrentBuild` reloads once per visit; after that
     * the fallback shows, and its button reloads by hand.
     */
    if (isChunkLoadError(error)) reloadForCurrentBuild()
  }

  render() {
    if (!this.state.failed) return this.props.children

    const { heading, body, action } = copyForDocument()

    return (
      <section className="flex min-h-dvh flex-col items-center justify-center bg-df-bg px-6 text-center">
        <h1 className="font-display text-[clamp(2rem,6vw,3.5rem)] uppercase leading-[0.9] tracking-[-0.015em] text-df-text">
          {heading}
        </h1>
        <p className="mt-5 max-w-md text-base leading-relaxed text-df-text-muted">{body}</p>
        <Button size="lg" className="mt-8" onClick={() => window.location.reload()}>
          {action}
        </Button>
      </section>
    )
  }
}
