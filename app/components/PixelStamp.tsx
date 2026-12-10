'use client'

import Image from 'next/image'
import { useRef } from 'react'
import { reducedMotion, save, setRootAttr, useRootAttr } from '../lib/root'
import { chime } from '../lib/sound'

/**
 * 16-bit mode: the stamp photo in the footer switches it. A block wipe covers the page while it changes.
 * The pixel typeface is declared with preload off, so the browser fetches it only when the mode is on.
 */
export default function PixelStamp() {
  const on = useRootAttr('data-pixel') === 'on'
  const busy = useRef(false)

  function set(next: boolean) {
    setRootAttr('data-pixel', next ? 'on' : null)
    save('pixel', next ? 'on' : 'off')
  }

  // fill the screen with blocks in random order, switch, then take them away
  function wipe(then: () => void) {
    const cv = document.querySelector<HTMLCanvasElement>('.px-wipe')
    const x = cv?.getContext('2d')
    if (!cv || !x) { then(); busy.current = false; return }
    const w = innerWidth, h = innerHeight, size = 32
    cv.width = w
    cv.height = h
    cv.classList.add('on')
    const cols = Math.ceil(w / size), rows = Math.ceil(h / size)
    const cells = Array.from({ length: cols * rows }, (_, i) => i)
    for (let j = cells.length - 1; j > 0; j--) {
      const r = Math.floor(Math.random() * (j + 1))
      ;[cells[j], cells[r]] = [cells[r], cells[j]]
    }
    const steps = 8, per = Math.ceil(cells.length / steps)
    let step = 0
    x.fillStyle = getComputedStyle(document.body).color
    const cell = (i: number, fill: boolean) => {
      const cx = (i % cols) * size, cy = Math.floor(i / cols) * size
      if (fill) x.fillRect(cx, cy, size, size)
      else x.clearRect(cx, cy, size, size)
    }
    const tick = setInterval(() => {
      cells.slice((step % steps) * per, ((step % steps) + 1) * per).forEach((i) => cell(i, step < steps))
      step++
      if (step === steps) then()
      if (step === steps * 2) {
        clearInterval(tick)
        cv.classList.remove('on')
        busy.current = false
      }
    }, 32)
  }

  return (
    <button
      className="stamp-btn"
      type="button"
      aria-pressed={on}
      aria-label="16-bit mode"
      onClick={() => {
        if (busy.current) return
        const next = !on
        chime(next)
        if (reducedMotion()) return set(next)
        busy.current = true
        wipe(() => set(next))
      }}
    >
      <Image className="stamp" src="/assets/me.jpg" width={400} height={400} alt="" loading="lazy" />
      <span className="stamp-hint" aria-hidden="true">
        <span className="sh-on">Press start: 16-bit</span>
        <span className="sh-off">Exit 16-bit</span>
      </span>
    </button>
  )
}
