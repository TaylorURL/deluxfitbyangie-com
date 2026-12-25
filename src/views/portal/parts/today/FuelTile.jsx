import { Flame } from 'lucide-react'
import { Card, Meter, Stat } from '@deluxfit/ds'
import { useContent } from '@/hooks/language/useContent'
import CountUp from '@/components/reactbits/CountUp'
import TileLink from './TileLink'

export default function FuelTile({ nutrition, hasCoaching, onNavigate }) {
  const { portal } = useContent()
  const copy = portal.hero
  const macros = nutrition
    ? [
        { label: portal.nutrition.proteinLabel, value: nutrition.protein_g },
        { label: portal.nutrition.carbsLabel, value: nutrition.carbs_g },
        { label: portal.nutrition.fatLabel, value: nutrition.fat_g },
      ].filter(macro => macro.value != null)
    : []
  // Each macro bar is scaled to the largest of the three, so the bars compare with each other.
  const macroCeiling = macros.reduce((max, macro) => Math.max(max, Number(macro.value)), 0)

  return (
    <Card className="flex flex-col">
      <Stat
        icon={Flame}
        label={copy.todaysFuel}
        unit={nutrition?.calorie_target != null ? copy.kcal : undefined}
        value={
          nutrition?.calorie_target != null ? (
            <CountUp to={nutrition.calorie_target} duration={0.9} />
          ) : (
            '—'
          )
        }
      />
      {macros.length > 0 ? (
        <div className="mt-4 flex flex-col gap-2.5">
          {macros.map(macro => (
            <Meter
              key={macro.label}
              value={Number(macro.value)}
              max={macroCeiling}
              label={macro.label}
            >
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-[11px] font-700 uppercase tracking-[0.12em] text-df-text-faint">
                  {macro.label}
                </span>
                <span className="text-[13px] font-600 tabular-nums text-df-text">
                  {macro.value}
                  {portal.nutrition.grams}
                </span>
              </div>
            </Meter>
          ))}
        </div>
      ) : (
        <p className="mt-4 flex-1 text-[15px] leading-relaxed text-df-text-muted">
          {hasCoaching ? copy.noFuel : copy.planLocked}
        </p>
      )}
      {nutrition && (
        <TileLink onNavigate={onNavigate} view="nutrition">
          {copy.viewNutrition}
        </TileLink>
      )}
    </Card>
  )
}
