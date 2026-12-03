import { Reveal, Section, SplitHeading, cn } from '@deluxfit/ds'

/**
 * What a program includes, as a numbered list under thin lines, in two columns,
 * with a small icon at the end of each row. `children` are drawings shown
 * under the list.
 *
 * @param {object} props
 * @param {string} props.eyebrow
 * @param {string} props.heading
 * @param {string} [props.accent]
 * @param {string} [props.id]
 * @param {Array<{icon: React.ComponentType, title: string, description?: string}>} props.items
 * @param {React.ReactNode} [props.children]
 */
export default function IncludesGrid({ id, eyebrow, heading, accent, items = [], children }) {
  return (
    <Section id={id} eyebrow={eyebrow} heading={heading} accent={accent}>
      <ol className="grid border-b border-df-border lg:grid-cols-2 lg:gap-x-12">
        {items.map(({ icon: Icon, title, description }, index) => (
          <Reveal key={title} delay={index * 0.04} as="li" className="flex">
            <div className="grid w-full grid-cols-[3rem_1fr_auto] items-start gap-x-4 border-t border-df-border py-6 sm:gap-x-5 sm:py-7">
              <span
                aria-hidden="true"
                className="font-400 font-display text-[1.75rem] tabular-nums leading-none tracking-[-0.02em] text-df-accent-bright"
              >
                {String(index + 1).padStart(2, '0')}
              </span>
              <div className="min-w-0">
                <SplitHeading as="h3" size="card" text={title} />
                {description && (
                  <p className="mt-2 max-w-[44ch] text-[15px] leading-relaxed text-df-text-muted">
                    {description}
                  </p>
                )}
              </div>
              {Icon && (
                <span
                  className={cn(
                    'hidden h-11 w-11 items-center justify-center rounded-df-full bg-df-surface-2 text-df-accent-bright shadow-df-sm sm:flex'
                  )}
                  aria-hidden="true"
                >
                  <Icon className="h-[18px] w-[18px]" strokeWidth={2} />
                </span>
              )}
            </div>
          </Reveal>
        ))}
      </ol>
      {children && (
        <Reveal className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-5">{children}</Reveal>
      )}
    </Section>
  )
}
