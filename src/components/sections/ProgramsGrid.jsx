import { PricingCard, Reveal, Section } from '@deluxfit/ds'
import { useContent } from '@/hooks/language/useContent'
import AnimatedBackdrop from '@/components/effects/AnimatedBackdrop'

export default function ProgramsGrid({ id = 'programs', highlightServiceId }) {
  const { programs, services } = useContent()
  const ordered = [
    services.membership,
    services.coaching,
    services.singleSession,
    services.liveProgram,
  ]
  const highlightId = highlightServiceId ?? 'coaching'

  return (
    <Section
      id={id}
      tone="dark"
      className="border-t border-df-border"
      heading={programs.heading}
      accent={programs.accent}
      subhead={programs.subhead}
    >
      <AnimatedBackdrop variant="particles" opacity={0.5} />

      {/* Two across, not four: at four each card is too narrow for the price and
          list to sit side by side. */}
      <div className="grid items-stretch gap-5 sm:gap-6 lg:grid-cols-2">
        {ordered.map((service, index) => (
          <Reveal key={service.id} delay={index * 0.06} className="flex">
            <PricingCardLink
              className="w-full"
              service={service}
              highlighted={service.id === highlightId}
            />
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

/**
 * Turns a service into a PricingCard. The bullets come from `includes`, or from
 * `perfectFor` for the single session, which lists who it suits.
 */
function PricingCardLink({ service, highlighted, className }) {
  return (
    <PricingCard
      className={className}
      name={service.name}
      price={service.price}
      period={service.period}
      description={service.summary}
      includes={service.includes ?? service.perfectFor ?? []}
      ctaLabel={service.cardCta}
      ctaHref={service.href}
      highlighted={highlighted}
      badgeLabel={service.badgeLabel}
    />
  )
}
