import type { RoutePoint } from '../../types/routePoint'
import { Card } from '../ui/Card'
import { RoutePointCard } from './RoutePointCard'

interface RoutePointBottomSheetProps {
  point: RoutePoint
  onSelect?: (point: RoutePoint) => void
}

export function RoutePointBottomSheet({
  point,
  onSelect,
}: RoutePointBottomSheetProps) {
  return (
    <Card className="bottom-sheet" aria-live="polite">
      <RoutePointCard point={point} onSelect={onSelect} />
    </Card>
  )
}
