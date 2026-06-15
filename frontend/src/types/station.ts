export interface Station {
  station_id: string
  id?: string
  code: string
  name: string
  type: string
  order: number
  objective?: string
  description_short?: string
  description_long?: string
  status?: string
  next_station_code?: string | null
  previous_station_code?: string | null
}

export interface AudioGuide {
  audio_url?: string | null
  transcript?: string
  short_version?: string
  duration_seconds?: number | null
}

export interface SafetyPoint {
  id?: string
  label: string
  description?: string
  level?: 'info' | 'care' | 'support'
}

export interface SafetyContext {
  alerts: SafetyPoint[]
  care_zone?: string | null
  support_recommended?: string | null
  next_safe_point?: string | null
}

export interface TouchResource {
  name?: string | null
  type?: string | null
  touch_allowed?: boolean
  instruction?: string | null
  restriction?: string | null
  material?: string | null
}

export interface StationContext {
  station: Station
  objective?: string
  written_guide?: string
  audio?: AudioGuide | null
  touch?: TouchResource | null
  safety?: SafetyContext | null
  next_station?: Station | null
  previous_station?: Station | null
}
