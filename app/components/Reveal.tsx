'use client'

import { useEffect } from 'react'
import { reducedMotion } from '../lib/root'

/** Entrances: blocks rise and cards deal in as they scroll into view. Renders nothing. */
export default function Reveal() {
  useEffect(() => {
    const items = document.querySelectorAll('.rise, .deck .slot')
    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('in'))
      return
    }
    const top = document.querySelector<HTMLElement>('.to-top')!
    const visible = new Set<Element>()
    const edges = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target)
        else visible.delete(entry.target)
      }
      top.hidden = visible.size > 0
    })
    document.querySelectorAll('#top, footer .rocket').forEach(el => edges.observe(el))
    if (reducedMotion()) {
      items.forEach(el => el.classList.add('in'))
      return () => edges.disconnect()
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add('in')
          io.unobserve(en.target)
        }
      })
    }, { rootMargin: '0px 0px 40px 0px' })
    items.forEach((el) => io.observe(el))
    return () => {
      edges.disconnect()
      io.disconnect()
    }
  }, [])
  return null
}
