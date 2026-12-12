'use client'

import { useEffect, useRef } from 'react'
import { jobs, railTicks } from '../data'
import { reducedMotion } from '../lib/root'

/** Vertical career bar: segments grow in, then the marker follows the job you are reading. */
export default function CareerRail() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const bar = ref.current
    if (!bar) return
    const here = bar.querySelector<HTMLElement>('.cb-here')!
    const links = Array.from(bar.querySelectorAll<HTMLAnchorElement>('[data-job]'))
    const jobEls: Record<string, HTMLElement> = {}
    document.querySelectorAll<HTMLElement>('.job[id]').forEach((j) => { jobEls[j.id] = j })
    const seg = (a: HTMLAnchorElement) => a.parentElement as HTMLElement

    function mark(id: string) {
      links.forEach((a) => {
        const on = a.dataset.job === id
        seg(a).classList.toggle('active', on)
        if (on) here.style.setProperty('--hy', seg(a).offsetTop + seg(a).offsetHeight / 2 + 'px')
      })
      bar!.classList.add('has-here')
    }

    if (!('IntersectionObserver' in window)) {
      bar.classList.add('grown')
      return
    }
    const grow = new IntersectionObserver((es, o) => {
      es.forEach((e) => {
        if (e.isIntersecting) {
          bar.classList.add('grown')
          o.disconnect()
        }
      })
    }, { threshold: 0.2 })
    grow.observe(bar)

    // where a block's middle sits on screen (offsetTop ignores the grow-in scale)
    const segMid = (a: HTMLAnchorElement) => bar.getBoundingClientRect().top + seg(a).offsetTop + seg(a).offsetHeight / 2

    // A click on the rail scrolls that job beside its own block, and holds the choice while the page moves.
    let lock: string | null = null
    let lockTimer: ReturnType<typeof setTimeout> | undefined
    const clicks = links.map((a) => {
      const onClick = (e: MouseEvent) => {
        const id = a.dataset.job!
        const job = jobEls[id]
        if (!job) return
        e.preventDefault()
        const details = job.querySelector('details')
        if (details) details.open = true
        const stick = parseFloat(getComputedStyle(bar).top) || 0
        const r = job.getBoundingClientRect()
        const y = scrollY + r.top + r.height / 2 - (stick + seg(a).offsetTop + seg(a).offsetHeight / 2)
        scrollTo({ top: Math.max(0, y), behavior: reducedMotion() ? 'auto' : 'smooth' })
        job.classList.remove('flash')
        void job.offsetWidth
        job.classList.add('flash')
        lock = id
        mark(id)
        clearTimeout(lockTimer)
        lockTimer = setTimeout(() => { lock = null }, 1200)
      }
      a.addEventListener('click', onClick)
      return () => a.removeEventListener('click', onClick)
    })

    // The selected block is the one whose job card sits right beside it.
    function pick() {
      if (lock) {
        clearTimeout(lockTimer)
        lockTimer = setTimeout(() => { lock = null }, 200)
        return
      }
      let best: string | null = null
      let bestD = Infinity
      links.forEach((a) => {
        const job = jobEls[a.dataset.job!]
        if (!job) return
        const r = job.getBoundingClientRect()
        const d = Math.abs(segMid(a) - (r.top + r.bottom) / 2) // block middle against card middle
        if (d < bestD) {
          bestD = d
          best = a.dataset.job!
        }
      })
      if (best) mark(best)
    }
    const resize = () => {
      const a = bar.querySelector<HTMLAnchorElement>('.active [data-job]')
      if (a) mark(a.dataset.job!)
    }
    addEventListener('scroll', pick, { passive: true })
    addEventListener('resize', resize)
    pick()
    return () => {
      grow.disconnect()
      clicks.forEach((off) => off())
      clearTimeout(lockTimer)
      removeEventListener('scroll', pick)
      removeEventListener('resize', resize)
    }
  }, [])

  return (
    <figure className="cbar" ref={ref}>
      <figcaption className="cb-ticks" aria-hidden="true">
        {railTicks.map((t) => (
          <span key={t.label} style={{ '--p': t.p, '--g': t.g } as React.CSSProperties}>{t.label}</span>
        ))}
      </figcaption>
      <ol className="cb-track" role="list" aria-label="Seven teams on a timeline from now back to 2010">
        {jobs.map((j, i) => (
          <li key={j.id} className={j.now ? 'cb-seg now' : 'cb-seg'} style={{ '--y': j.years, '--i': i } as React.CSSProperties}>
            <a href={`#${j.id}`} data-job={j.id} aria-label={`${j.company}, ${j.span}`} title={`${j.company}, ${j.span}`}>
              <span className="cb-name">{j.short}</span>
            </a>
          </li>
        ))}
      </ol>
      <span className="cb-here" aria-hidden="true"></span>
    </figure>
  )
}
