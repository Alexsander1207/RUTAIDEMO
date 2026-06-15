export type OrientationMode = 'audio' | 'text' | 'short' | 'steps'

export interface AccessibilityPreferences {
  largeText: boolean
  highContrast: boolean
  reduceMotion: boolean
  preferWritten: boolean
  preferAudio: boolean
  speechEnabled: boolean
  shortFirst: boolean
  stepByStep: boolean
  orientationMode: OrientationMode
}
