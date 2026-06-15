import { apiClient } from './apiClient'
import type { BarrierReport, BarrierReportCreate } from '../types/report'

export const reportService = {
  listReports(): Promise<BarrierReport[]> {
    return apiClient.get<BarrierReport[]>('/api/reports')
  },
  createReport(report: BarrierReportCreate): Promise<BarrierReport> {
    return apiClient.post<BarrierReport, BarrierReportCreate>(
      '/api/reports',
      report,
    )
  },
}
