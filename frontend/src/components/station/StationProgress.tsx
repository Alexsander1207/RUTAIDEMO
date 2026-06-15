interface StationProgressProps {
  current: number
  total: number
}

export function StationProgress({ current, total }: StationProgressProps) {
  const percentage = Math.round((current / total) * 100)

  return (
    <div
      className="station-progress"
      role="group"
      aria-label={`Estación ${current} de ${total}`}
    >
      <p>
        Estación {current} de {total}
      </p>
      <div
        className="progress-track"
        role="progressbar"
        aria-valuemin={1}
        aria-valuemax={total}
        aria-valuenow={current}
        aria-label={`Progreso del recorrido: estación ${current} de ${total}`}
      >
        <span style={{ width: `${percentage}%` }} />
      </div>
    </div>
  )
}
