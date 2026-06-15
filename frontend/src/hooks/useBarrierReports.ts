import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { reportService } from '../services/reportService'
import type { BarrierReportCreate } from '../types/report'

export function useBarrierReports() {
  return useQuery({
    queryKey: ['barrier-reports'],
    queryFn: reportService.listReports,
    retry: 1,
  })
}

export function useCreateBarrierReport() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (report: BarrierReportCreate) =>
      reportService.createReport(report),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['barrier-reports'] })
    },
  })
}
