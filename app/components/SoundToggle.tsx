'use client'

import { useEffect, useSyncExternalStore } from 'react'
import { loadSounds, play, setSoundsOn, SOUND_TARGETS, soundFor, soundsOn, subscribeSounds } from '../lib/sound'

/** The mute button. It also listens to the whole page and plays a click for every button and in-page link. */
export default function SoundToggle() {
  const on = useSyncExternalStore(subscribeSounds, soundsOn, () => true)

  useEffect(() => {
    // load the samples on the first sign of a visitor, so the first click already has sound
    const firsts = ['pointerover', 'touchstart', 'keydown', 'scroll'].map((t) => {
      const first = () => {
        loadSounds()
        removeEventListener(t, first, true)
      }
      addEventListener(t, first, { capture: true, passive: true })
      return () => removeEventListener(t, first, true)
    })

    let pressed: Element | null = null
    let pressedName: ReturnType<typeof soundFor> | null = null
    const down = (e: PointerEvent) => {
      loadSounds()
      const el = (e.target as Element).closest(SOUND_TARGETS)
      if (!el || e.button > 0) return
      pressed = el
      pressedName = soundFor(el)
      play(pressedName, 'down', el.classList.contains('sound-toggle'))
    }
    const click = (e: MouseEvent) => {
      const el = (e.target as Element).closest(SOUND_TARGETS)
      if (!el) return
      const isMute = el.classList.contains('sound-toggle')
      const n = el === pressed && pressedName ? pressedName : soundFor(el)
      if (e.detail === 0) play(n, 'down', isMute) // keyboard press
      play(n, 'up', isMute)
      pressed = null
    }
    document.addEventListener('pointerdown', down, true)
    document.addEventListener('click', click, true)
    return () => {
      firsts.forEach((off) => off())
      document.removeEventListener('pointerdown', down, true)
      document.removeEventListener('click', click, true)
    }
  }, [])

  return (
    <button
      type="button"
      className="theme-toggle sound-toggle"
      aria-pressed={on}
      aria-label="Button sounds"
      title="Button sounds"
      onClick={() => setSoundsOn(!on)}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path className="st-body" d="M4 9h4l5-4v14l-5-4H4z" />
        <path className="st-wave" d="M16 9.5a3.5 3.5 0 0 1 0 5M18.5 7a7 7 0 0 1 0 10" />
        <path className="st-off" d="M16 9l5 6M21 9l-5 6" />
      </svg>
    </button>
  )
}
