'use client'

import { useState } from 'react'

function Secret({ spot, label }: { spot: string; label: string }) {
  const [shown, setShown] = useState(false)
  return (
    <button
      type="button"
      className={spot}
      aria-label={label}
      aria-pressed={shown}
      onClick={() => setShown(!shown)}
    />
  )
}

export default function Desk({ onTravel }: { onTravel: () => void }) {
  const [paused, setPaused] = useState(false)
  return (
    <figure className="desk">
      <div
        className="desk-scene"
        role="group"
        aria-label="Pixel art of Mac at his desk, seen from behind. Two monitors, a globe, a family photo and a coffee mug sit below a city view."
        style={{ animationPlayState: paused ? 'paused' : 'running' }}
      >
        <Secret spot="window" label="Flying saucer outside the window" />
        <Secret spot="code" label="Robot on the left monitor" />
        <Secret spot="preview" label="Cat on the right monitor" />
        <button type="button" className="desk-globe" aria-label="Open travel globe" title="Open travel globe" onClick={onTravel} />
        <Secret spot="mug" label="Heart above the coffee mug" />
      </div>
      <figcaption>
        <div>
          Husband to Bev, dad to Uno and Una.
          <small>Try the window, screens, globe or mug.</small>
        </div>
        <button className="desk-pause" type="button" onClick={() => setPaused(!paused)}
          aria-label={paused ? 'Play desk animation' : 'Pause desk animation'}>
          <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden="true">
            <path d={paused ? 'M3 1l11 7-11 7z' : 'M2 1h4v14H2zm8 0h4v14h-4z'} />
          </svg>
        </button>
      </figcaption>
    </figure>
  )
}
