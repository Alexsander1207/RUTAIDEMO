import { useState } from 'react'
import { Send } from 'lucide-react'
import { useCreateBarrierReport } from '../../hooks/useBarrierReports'
import type { BarrierCategory } from '../../types/report'
import { Button } from '../ui/Button'
import { StatusMessage } from '../ui/StatusMessage'

const barrierOptions: BarrierCategory[] = [
  'No encontré la señal',
  'El audio no funcionó',
  'La ruta no fue clara',
  'Necesité apoyo adicional',
  'Otro',
]

interface BarrierReportFormProps {
  stationId: string
  onSuccess: () => void
}

export function BarrierReportForm({
  stationId,
  onSuccess,
}: BarrierReportFormProps) {
  const [category, setCategory] = useState<BarrierCategory>(barrierOptions[0])
  const [detail, setDetail] = useState('')
  const createReport = useCreateBarrierReport()

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    createReport.mutate(
      {
        station_id: stationId,
        category,
        detail: detail.trim() || undefined,
      },
      {
        onSuccess: () => {
          setDetail('')
          onSuccess()
        },
      },
    )
  }

  return (
    <form className="report-form" onSubmit={handleSubmit}>
      <StatusMessage>
        Tu reporte es anónimo y ayuda a mejorar la accesibilidad de la ruta.
      </StatusMessage>

      <fieldset>
        <legend>Selecciona la barrera encontrada</legend>
        <div className="option-grid">
          {barrierOptions.map((option) => (
            <label className="radio-option" key={option}>
              <input
                type="radio"
                name="category"
                value={option}
                checked={category === option}
                onChange={() => setCategory(option)}
              />
              <span>{option}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <label className="field-label" htmlFor="barrier-detail">
        Detalle opcional
        <textarea
          id="barrier-detail"
          value={detail}
          onChange={(event) => setDetail(event.currentTarget.value)}
          rows={5}
          placeholder="Describe la barrera sin incluir datos personales."
        />
      </label>

      {createReport.isError ? (
        <StatusMessage variant="error">
          No se pudo enviar el reporte. El formulario queda listo para integrarse
          cuando el backend esté disponible.
        </StatusMessage>
      ) : null}

      <Button
        type="submit"
        variant="primary"
        size="large"
        disabled={createReport.isPending}
      >
        <Send aria-hidden="true" size={20} />
        {createReport.isPending ? 'Enviando reporte' : 'Enviar reporte'}
      </Button>
    </form>
  )
}
