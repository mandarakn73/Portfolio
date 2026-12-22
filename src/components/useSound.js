import { useCallback, useRef, useState } from 'react'

/** Soft chime made with the Web Audio API, so no audio files are needed. Off until chosen. */
export default function useSound() {
  const [enabled, setEnabled] = useState(false)
  const context = useRef(null)

  const chime = useCallback((step = 0) => {
    const audio = context.current
    if (!audio) return
    const notes = [261.6, 293.7, 329.6, 392, 440, 523.3, 587.3, 659.3]
    const oscillator = audio.createOscillator()
    const gain = audio.createGain()
    oscillator.type = 'sine'
    oscillator.frequency.value = notes[step % notes.length]
    gain.gain.setValueAtTime(0.0001, audio.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.08, audio.currentTime + 0.03)
    gain.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + 0.9)
    oscillator.connect(gain).connect(audio.destination)
    oscillator.start()
    oscillator.stop(audio.currentTime + 1)
  }, [])

  const toggle = useCallback(
    (next) => {
      if (next) {
        const Audio = window.AudioContext || window.webkitAudioContext
        if (!Audio) return
        context.current ||= new Audio()
        context.current.resume()
      } else {
        context.current?.suspend()
      }
      setEnabled(next)
    },
    [],
  )

  return { enabled, toggle, chime }
}
