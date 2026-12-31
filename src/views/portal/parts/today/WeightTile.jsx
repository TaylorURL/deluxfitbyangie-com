import { LineChart } from 'lucide-react'
import { Card, Stat } from '@deluxfit/ds'
import { useContent } from '@/hooks/language/useContent'
import CountUp from '@/components/reactbits/CountUp'
import Sparkline from '@/components/charts/Sparkline'
import TileLink from './TileLink'

export default function WeightTile({ progress, onNavigate }) {
  const { portal } = useContent()
  const copy = portal.hero
  const weights = progress.filter(entry => entry.weight != null).map(entry => Number(entry.weight))
  const trend = [...weights].reverse()
  const latestWeight = weights[0]
  // Compare with the entry before this one, which is how someone logging weekly thinks about it.
  const previousWeight = weights[1]
  const weightDelta =
    latestWeight != null && previousWeight != null
      ? Number((latestWeight - previousWeight).toFixed(1))
      : null

  return (
    <Card className="flex flex-col">
      <Stat
        icon={LineChart}
        label={copy.latestWeight}
        unit={latestWeight != null ? 'lb' : undefined}
        value={latestWeight != null ? <CountUp to={latestWeight} duration={0.9} /> : '—'}
        delta={weightDelta}
        deltaLabel={weightDelta != null ? copy.sinceLast : undefined}
        goodDirection="down"
      />
      {trend.length >= 2 ? (
        <div className="mt-4">
          <Sparkline values={trend} height={44} />
        </div>
      ) : (
        <p className="mt-4 text-[13px] text-df-text-faint">
          {progress.length} {copy.entries}
        </p>
      )}
      <TileLink onNavigate={onNavigate} view="progress">
        {latestWeight != null ? copy.viewProgress : copy.startTracking}
      </TileLink>
    </Card>
  )
}
