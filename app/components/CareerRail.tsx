'use client'

import { useEffect, useRef } from 'react'
import { jobs } from '../data'

export default function CareerRail() {
  const ref = useRef<HTMLOListElement>(null)

  useEffect(() => {
    const rail = ref.current!
    const rows = Array.from(rail.children)

    // Highlight the row at the centre of the viewport, even when a card expands.
    function pick() {
      const mid = window.innerHeight / 2
      const active = rows.find(row => row.getBoundingClientRect().bottom >= mid) ?? rows.at(-1)
      rows.forEach(row => row.classList.toggle('active', row === active))
    }

    const observer = new ResizeObserver(pick)
    observer.observe(rail)
    window.addEventListener('scroll', pick, { passive: true })
    window.addEventListener('resize', pick)
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', pick)
      window.removeEventListener('resize', pick)
    }
  }, [])

  function showJob(id: string) {
    const job = document.getElementById(id)!
    const details = job.querySelector('details')
    if (details) details.open = true
    job.scrollIntoView({ block: 'center' })
    job.classList.remove('flash')
    void job.offsetWidth
    job.classList.add('flash')
  }

  return (
    <ol className="cbar" ref={ref} role="list" aria-label="Seven teams on a timeline from now back to 2010">
      {jobs.map(j => (
        <li key={j.id} className={j.now ? 'cb-seg rise now' : 'cb-seg rise'}>
          <a
            href={`#${j.id}`}
            aria-label={`${j.company}, ${j.span}`}
            title={`${j.company}, ${j.span}`}
            onClick={event => {
              event.preventDefault()
              showJob(j.id)
            }}
          >
            <span className="cb-year">{j.span.split('–').at(-1)}</span>
            <span className="cb-name">{j.short}</span>
          </a>
        </li>
      ))}
    </ol>
  )
}
