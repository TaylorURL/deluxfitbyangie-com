import { Container, Skeleton, cn } from '@deluxfit/ds'

/**
 * The loading placeholder shown while a page's chunk downloads. It copies
 * PageHero's layout without the words, so the real page lands in the same
 * place instead of pushing content down. Only the hero is drawn, because the
 * rest differs by page.
 *
 * @param {object} props
 * @param {'wide'|'aside'} [props.hero] - the shape of the page's hero. The four
 *   service pages have a price tile beside the text, which puts the headline
 *   lower; without it the placeholder headline would sit far too high.
 */
const HEADLINE_LINE = 'h-[calc(clamp(2.25rem,7vw,4.5rem)*0.9)]'
const STANDFIRST_LINE = 'h-7'

{
  /* The middle height of the four price tiles, the closest fit for any service page. */
}
const ASIDE_HEIGHT = 'h-[33.5rem]'

export default function RouteFallback({ hero = 'wide' }) {
  const hasAside = hero === 'aside'

  return (
    <section
      aria-busy="true"
      aria-live="polite"
      className="relative isolate overflow-hidden bg-df-bg pb-12 pt-[calc(var(--df-header-height)+1.5rem)] sm:pb-16"
    >
      <Container size="lg">
        <div
          className={cn(
            hasAside
              ? 'grid items-end gap-10 sm:gap-12 lg:grid-cols-[1.35fr_1fr]'
              : 'flex flex-col items-start'
          )}
        >
          <div className="flex max-w-3xl flex-col items-start">
            <span className="inline-flex items-center gap-3">
              <span className="h-px w-7 bg-df-accent" aria-hidden="true" />
              {/* The eyebrow is one to four words, so use the middle width of the eight pages that share this hero. */}
              <Skeleton className="h-4 w-[10.375rem]" radius="xs" />
            </span>

            <div className="mt-5 w-full max-w-[17ch] pb-[calc(clamp(2.25rem,7vw,4.5rem)*0.12)] font-display text-[clamp(2.25rem,7vw,4.5rem)] sm:mt-6">
              <Skeleton className={`${HEADLINE_LINE} w-full`} radius="xs" />
              <Skeleton className={`${HEADLINE_LINE} w-[72%]`} radius="xs" />
            </div>

            <div className="mt-6 w-full max-w-2xl">
              <Skeleton className={`${STANDFIRST_LINE} w-full`} radius="xs" />
              <Skeleton className={`${STANDFIRST_LINE} w-[58%]`} radius="xs" />
            </div>

            {/* Only service heroes end with two buttons; drawing them elsewhere would
                reserve 84px the page then takes back. */}
            {hasAside && (
              <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
                <Skeleton className="h-df-control-lg w-full sm:w-52" />
                <Skeleton className="h-df-control-lg w-full sm:w-56" />
              </div>
            )}
          </div>

          {hasAside && (
            <div className="mx-auto w-full max-w-sm lg:mx-0 lg:justify-self-end">
              <Skeleton className={`${ASIDE_HEIGHT} w-full`} radius="lg" />
            </div>
          )}
        </div>
      </Container>
    </section>
  )
}
