'use client'

import { useState } from 'react'
import { reducedMotion } from '../lib/root'

/** "Back to top": the rocket lifts off, then the page flies up. */
export default function Rocket({ floating = false }: { floating?: boolean }) {
  const className = floating ? 'rocket to-top' : 'rocket'
  const [launch, setLaunch] = useState(false)
  return (
    <a
      className={launch ? `${className} launch` : className}
      hidden={floating}
      aria-label={floating ? 'Back to top' : undefined}
      href="#top"
      onClick={(e) => {
        if (launch || reducedMotion()) return
        e.preventDefault()
        setLaunch(true)
        setTimeout(() => {
          window.scrollTo({ top: 0, behavior: 'smooth' })
          history.replaceState(null, '', '#top')
        }, 450)
        setTimeout(() => setLaunch(false), 1600)
      }}
    >
      <span className="rk-ship" aria-hidden="true">
        <svg viewBox="0 0 32 48">
          <path className="rk-flame" d="M11 38q5 12 10 0q-5 4-10 0z" />
          <path className="rk-body" d="M16 2c7 6 9 16 7 30H9C7 18 9 8 16 2z" />
          <circle className="rk-win" cx="16" cy="17" r="4" />
          <path className="rk-fin" d="M9 24l-6 10v4l6-4zM23 24l6 10v4l-6-4z" />
        </svg>
      </span>
      {!floating && 'Back to top'}
    </a>
  )
}
