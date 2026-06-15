import { useCallback, useEffect, useMemo, useRef, useState } from 'react'

type SpeechStatus = 'idle' | 'speaking' | 'unsupported' | 'error'

export function useSpeechSynthesis() {
  const lastTextRef = useRef('')
  const [status, setStatus] = useState<SpeechStatus>('idle')

  const isSupported = useMemo(
    () =>
      typeof window !== 'undefined' &&
      'speechSynthesis' in window &&
      'SpeechSynthesisUtterance' in window,
    [],
  )

  const stop = useCallback(() => {
    if (!isSupported) {
      setStatus('unsupported')
      return
    }

    window.speechSynthesis.cancel()
    setStatus('idle')
  }, [isSupported])

  const speak = useCallback(
    (text: string) => {
      const trimmedText = text.trim()

      if (!trimmedText) {
        return
      }

      lastTextRef.current = trimmedText

      if (!isSupported) {
        setStatus('unsupported')
        return
      }

      try {
        window.speechSynthesis.cancel()

        const utterance = new SpeechSynthesisUtterance(trimmedText)
        utterance.lang = 'es-PE'
        utterance.rate = 0.92
        utterance.pitch = 1
        utterance.onend = () => setStatus('idle')
        utterance.onerror = () => setStatus('error')

        setStatus('speaking')
        window.speechSynthesis.speak(utterance)
      } catch {
        setStatus('error')
      }
    },
    [isSupported],
  )

  const repeat = useCallback(() => {
    if (lastTextRef.current) {
      speak(lastTextRef.current)
    }
  }, [speak])

  useEffect(() => {
    return () => {
      if (isSupported) {
        window.speechSynthesis.cancel()
      }
    }
  }, [isSupported])

  const message =
    status === 'unsupported'
      ? 'Tu navegador no permite lectura por voz en este momento. Puedes leer la información en pantalla.'
      : status === 'error'
        ? 'No se pudo iniciar la lectura por voz. Puedes leer la información en pantalla.'
        : ''

  return {
    isSupported,
    isSpeaking: status === 'speaking',
    status,
    message,
    speak,
    stop,
    repeat,
  }
}
