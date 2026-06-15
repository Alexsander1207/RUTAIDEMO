import { apiClient } from './apiClient'
import type {
  AudioGuide,
  SafetyContext,
  Station,
  StationContext,
  TouchResource,
} from '../types/station'

function getStationIdentifier(station: Station): string {
  return station.station_id || station.id || station.code
}

export const stationService = {
  listStations(): Promise<Station[]> {
    return apiClient.get<Station[]>('/api/stations')
  },
  getStationByCode(code: string): Promise<Station> {
    return apiClient.get<Station>(`/api/stations/by-code/${code}`)
  },
  getStationContext(stationId: string): Promise<StationContext> {
    return apiClient.get<StationContext>(`/api/stations/${stationId}/context`)
  },
  getStationAudio(stationId: string): Promise<AudioGuide> {
    return apiClient.get<AudioGuide>(`/api/stations/${stationId}/audio`)
  },
  getStationSafety(stationId: string): Promise<SafetyContext> {
    return apiClient.get<SafetyContext>(`/api/stations/${stationId}/safety`)
  },
  getStationTouch(stationId: string): Promise<TouchResource> {
    return apiClient.get<TouchResource>(`/api/stations/${stationId}/touch`)
  },
  getStationIdentifier,
}
