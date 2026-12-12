'use client'

import { useEffect } from 'react'
import { save, setRootAttr, useRootAttr } from '../lib/root'

/** Day (yellow) or space (dark). */
export default function ThemeToggle() {
  const space = useRootAttr('data-theme') === 'space'

  useEffect(() => {
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', space ? '#05061a' : '#ffd23f')
  }, [space])

  return (
    <button
      type="button"
      className="theme-toggle"
      title="Space mode"
      aria-pressed={space}
      onClick={() => {
        const next = space ? 'day' : 'space'
        setRootAttr('data-theme', next)
        save('theme', next)
      }}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle className="tt-planet" cx="12" cy="12" r="6" />
        <ellipse className="tt-ring" cx="12" cy="12" rx="11" ry="3.6" transform="rotate(-20 12 12)" />
      </svg>
      <span className="tt-label">Space mode</span>
    </button>
  )
}
