'use client'

import { useEffect } from 'react'
import { reducedMotion } from '../lib/root'

/** Entrances: blocks rise and cards deal in as they scroll into view. Renders nothing. */
export default function Reveal() {
  useEffect(() => {
    const items = document.querySelectorAll('.rise, .deck .slot')
    if (!('IntersectionObserver' in window) || reducedMotion()) {
      items.forEach((el) => el.classList.add('in'))
      return
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add('in')
          io.unobserve(en.target)
        }
      })
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 })
    items.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
  return null
}
