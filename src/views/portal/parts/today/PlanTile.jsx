import { ClipboardList } from 'lucide-react'
import { Card, Meter } from '@deluxfit/ds'
import { useContent } from '@/hooks/language/useContent'
import { DAY } from '@/utils/dates/DayUtility'
import TileLabel from './TileLabel'
import TileLink from './TileLink'

export default function PlanTile({ plan, hasCoaching, onNavigate }) {
  const { portal } = useContent()
  const copy = portal.hero
  const planWeeks = Array.isArray(plan?.content?.weeks) ? plan.content.weeks.length : 0
  const planAge = plan?.created_at
    ? Math.floor((Date.now() - new Date(plan.created_at).getTime()) / DAY)
    : 0
  const planWeek = planWeeks > 0 ? Math.min(planWeeks, Math.floor(planAge / 7) + 1) : 0

  return (
    <Card className="flex flex-col lg:col-span-7">
      <div className="flex items-start justify-between gap-3">
        <TileLabel icon={ClipboardList}>{copy.currentPlan}</TileLabel>
        {planWeeks > 0 && (
          <span className="text-[12px] font-600 tabular-nums text-df-accent-bright">
            {planWeek} / {planWeeks} {copy.weeks}
          </span>
        )}
      </div>
      {plan ? (
        <div className="mt-5">
          <p className="font-400 font-display text-[clamp(1.75rem,3.5vw,2.5rem)] uppercase leading-[0.95] tracking-[-0.015em] text-df-text">
            {plan.title}
          </p>
          {plan.summary && (
            <p className="mt-3 max-w-df-measure text-[15px] leading-relaxed text-df-text-muted">
              {plan.summary}
            </p>
          )}
          {planWeeks > 0 && (
            <div className="mt-6">
              <Meter value={planWeek} max={planWeeks} label={copy.currentPlan}>
                <div className="flex items-baseline justify-between gap-3 text-[11px] font-700 uppercase tracking-[0.12em] text-df-text-faint">
                  <span>
                    {portal.library.weekLabel} {planWeek}
                  </span>
                  <span className="tabular-nums">
                    {Math.round((planWeek / planWeeks) * 100)}% {copy.planProgress}
                  </span>
                </div>
              </Meter>
            </div>
          )}
        </div>
      ) : (
        <p className="mt-5 text-[15px] leading-relaxed text-df-text-muted">
          {hasCoaching ? copy.noPlan : copy.planLocked}
        </p>
      )}
      {plan && (
        <TileLink onNavigate={onNavigate} view="plan">
          {copy.viewPlan}
        </TileLink>
      )}
    </Card>
  )
}
