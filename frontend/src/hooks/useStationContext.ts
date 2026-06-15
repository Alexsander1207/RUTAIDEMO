import { useQuery } from '@tanstack/react-query'
import { stationService } from '../services/stationService'
import type { StationContext } from '../types/station'

export interface StationContextResult {
  context: StationContext
}

export function useStationContext(code?: string) {
  return useQuery({
    queryKey: ['station-context', code],
    enabled: Boolean(code),
    retry: 1,
    queryFn: async (): Promise<StationContextResult> => {
      if (!code) {
        throw new Error('No se recibió el código de estación.')
      }

      const station = await stationService.getStationByCode(code)
      const stationId = stationService.getStationIdentifier(station)
      const context = await stationService.getStationContext(stationId)

      return {
        context: {
          ...context,
          station: context.station ?? station,
        },
      }
    },
  })
}
