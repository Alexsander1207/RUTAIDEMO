import { useState } from 'react'
import { Ear, Square } from 'lucide-react'
import { useAssistantResponse } from '../../hooks/useAssistantResponse'
import { useSpeechSynthesis } from '../../hooks/useSpeechSynthesis'
import type { AssistantIntent } from '../../types/assistant'
import { Button } from '../ui/Button'
import { Card } from '../ui/Card'
import { StatusMessage } from '../ui/StatusMessage'

const intentButtons: Array<{ intent: AssistantIntent; label: string }> = [
  { intent: 'where_am_i', label: '¿Dónde estoy?' },
  { intent: 'short_version', label: 'Versión corta' },
  { intent: 'touch_allowed', label: '¿Qué puedo tocar?' },
  { intent: 'touch_restrictions', label: '¿Qué no puedo tocar?' },
  { intent: 'safety', label: 'Seguridad' },
  { intent: 'next_station', label: 'Siguiente estación' },
  { intent: 'need_support', label: 'Necesito apoyo' },
]

interface AssistantPanelProps {
  stationId: string
}

export function AssistantPanel({ stationId }: AssistantPanelProps) {
  const [lastResponse, setLastResponse] = useState('')
  const assistant = useAssistantResponse()
  const speech = useSpeechSynthesis()

  const requestAssistant = (intent: AssistantIntent) => {
    assistant.mutate(
      { station_id: stationId, intent },
      {
        onSuccess: (response) => {
          setLastResponse(response.response_text)
        },
      },
    )
  }

  return (
    <Card className="station-panel" aria-labelledby="assistant-title">
      <div className="section-heading">
        <p className="eyebrow">Asistencia guiada</p>
        <h2 id="assistant-title">Asistente guiado</h2>
        <p>
          El asistente entrega orientación contextual de la estación. No
          reemplaza al guía humano.
        </p>
      </div>

      <div className="assistant-grid" role="group" aria-label="Opciones del asistente">
        {intentButtons.map((button) => (
          <Button
            key={button.intent}
            variant="secondary"
            size="large"
            onClick={() => requestAssistant(button.intent)}
            disabled={assistant.isPending}
            aria-label={`${button.label} para esta estación`}
          >
            {button.label}
          </Button>
        ))}
      </div>

      {assistant.isPending ? (
        <StatusMessage>Consultando orientación contextual.</StatusMessage>
      ) : null}

      {assistant.isError ? (
        <StatusMessage variant="error">
          No se pudo consultar el asistente. El servicio queda preparado para
          integrarse cuando el backend esté disponible.
        </StatusMessage>
      ) : null}

      {lastResponse ? (
        <div className="assistant-response" role="status" aria-live="polite">
          <h3>Respuesta</h3>
          <p>{lastResponse}</p>
          <div className="button-grid">
            <Button
              variant="primary"
              size="large"
              onClick={() => speech.speak(lastResponse)}
              aria-label="Escuchar respuesta del asistente"
            >
              <Ear aria-hidden="true" size={20} />
              Escuchar respuesta
            </Button>
            {speech.isSpeaking ? (
              <Button variant="secondary" size="large" onClick={speech.stop}>
                <Square aria-hidden="true" size={20} />
                Detener lectura
              </Button>
            ) : null}
          </div>
        </div>
      ) : null}

      {speech.message ? <StatusMessage>{speech.message}</StatusMessage> : null}
    </Card>
  )
}
