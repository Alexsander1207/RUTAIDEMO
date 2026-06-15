export type AssistantIntent =
  | 'where_am_i'
  | 'short_version'
  | 'touch_allowed'
  | 'touch_restrictions'
  | 'safety'
  | 'next_station'
  | 'need_support'

export interface AssistantRequest {
  station_id: string
  intent: AssistantIntent
}

export interface AssistantResponse {
  response_text: string
  source: string
  can_speak: boolean
}
