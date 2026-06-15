export type BarrierCategory =
  | 'No encontré la señal'
  | 'El audio no funcionó'
  | 'La ruta no fue clara'
  | 'Necesité apoyo adicional'
  | 'Otro'

export interface BarrierReportCreate {
  station_id: string
  category: BarrierCategory
  detail?: string
}

export interface BarrierReport {
  report_id: string
  station_id: string
  category: BarrierCategory | string
  detail?: string | null
  status: 'abierto' | 'en_revision' | 'resuelto' | string
  created_at: string
}
