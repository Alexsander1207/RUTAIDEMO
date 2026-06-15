import { useRef, useState } from 'react'
import { Pause, Play, Repeat } from 'lucide-react'
import type { AudioGuide } from '../../types/station'
import { Button } from '../ui/Button'
import { Card } from '../ui/Card'
import { StatusMessage } from '../ui/StatusMessage'

interface AudioGuidePanelProps {
  audio?: AudioGuide | null
}

export function AudioGuidePanel({ audio }: AudioGuidePanelProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [audioError, setAudioError] = useState('')
  const [isPlaying, setIsPlaying] = useState(false)
  const hasAudio = Boolean(audio?.audio_url)

  const playAudio = () => {
    setAudioError('')

    audioRef.current
      ?.play()
      .then(() => setIsPlaying(true))
      .catch(() => {
        setAudioError(
          'No se pudo reproducir el archivo de audio. Puedes continuar con la guía escrita.',
        )
        setIsPlaying(false)
      })
  }

  const pauseAudio = () => {
    audioRef.current?.pause()
    setIsPlaying(false)
  }

  const repeatAudio = () => {
    if (audioRef.current) {
      audioRef.current.currentTime = 0
      void playAudio()
    }
  }

  return (
    <Card className="station-panel" aria-labelledby="audio-title">
      <div className="section-heading">
        <p className="eyebrow">Guía accesible</p>
        <h2 id="audio-title">Audio guía</h2>
      </div>

      {hasAudio ? (
        <>
          <audio
            ref={audioRef}
            src={audio?.audio_url ?? undefined}
            controls
            preload="none"
            onEnded={() => setIsPlaying(false)}
            onPause={() => setIsPlaying(false)}
            onPlay={() => setIsPlaying(true)}
          >
            Tu navegador no permite reproducir audio HTML.
          </audio>
          <div className="button-grid">
            <Button variant="primary" size="large" onClick={playAudio}>
              <Play aria-hidden="true" size={20} />
              Reproducir
            </Button>
            <Button
              variant="secondary"
              size="large"
              onClick={pauseAudio}
              disabled={!isPlaying}
            >
              <Pause aria-hidden="true" size={20} />
              Pausar
            </Button>
            <Button variant="secondary" size="large" onClick={repeatAudio}>
              <Repeat aria-hidden="true" size={20} />
              Repetir
            </Button>
          </div>
        </>
      ) : (
        <StatusMessage variant="prototype">
          El audio aún no está disponible. Puedes continuar con la guía escrita.
        </StatusMessage>
      )}

      {audioError ? (
        <StatusMessage variant="error">{audioError}</StatusMessage>
      ) : null}

      {audio?.short_version ? (
        <div className="text-block">
          <h3>Versión corta</h3>
          <p>{audio.short_version}</p>
        </div>
      ) : null}

      {audio?.transcript ? (
        <div className="text-block">
          <h3>Transcripción completa</h3>
          <p>{audio.transcript}</p>
        </div>
      ) : null}
    </Card>
  )
}
