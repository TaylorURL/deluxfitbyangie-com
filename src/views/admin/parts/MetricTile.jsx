import { Panel, Stat } from '@deluxfit/ds'

export function MetricTile({ label, value, icon: Icon, hint }) {
  return (
    <Panel
      elevation="flat"
      className="transition-shadow duration-df-base ease-df-out hover:shadow-df-md"
    >
      <Stat label={label} value={value} icon={Icon}>
        {hint && <p className="text-[13px] text-df-text-muted">{hint}</p>}
      </Stat>
    </Panel>
  )
}
