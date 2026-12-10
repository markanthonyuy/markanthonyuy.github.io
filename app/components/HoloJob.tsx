'use client'

import { reducedMotion } from '../lib/root'

/** The current job card: a holo foil that follows the pointer. */
export default function HoloJob({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <li
      className="job now rise"
      id={id}
      onPointerMove={(e) => {
        if (reducedMotion() || !matchMedia('(hover: hover)').matches) return
        const el = e.currentTarget, r = el.getBoundingClientRect()
        el.style.setProperty('--hx', (((e.clientX - r.left) / r.width) * 100).toFixed(1) + '%')
        el.style.setProperty('--hy', (((e.clientY - r.top) / r.height) * 100).toFixed(1) + '%')
      }}
      onPointerLeave={(e) => {
        e.currentTarget.style.removeProperty('--hx')
        e.currentTarget.style.removeProperty('--hy')
      }}
    >
      <span className="holo" aria-hidden="true"></span>
      {children}
    </li>
  )
}
