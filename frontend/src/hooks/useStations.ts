import { useQuery } from '@tanstack/react-query'
import { stationService } from '../services/stationService'

export function useStations() {
  return useQuery({
    queryKey: ['stations'],
    queryFn: stationService.listStations,
    retry: 1,
  })
}
