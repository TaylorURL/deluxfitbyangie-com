import { MicroLabel } from '@deluxfit/ds'

export default function TileLabel({ icon: Icon, children }) {
  return (
    <MicroLabel className="flex items-center gap-2">
      <Icon aria-hidden="true" className="h-3.5 w-3.5 text-df-accent-bright" />
      {children}
    </MicroLabel>
  )
}
