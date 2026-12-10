'use client'

import { useState } from 'react'
import { filters, projects, type Filter } from '../data'
import { finePointer, reducedMotion, tilt, untilt } from '../lib/root'
import Card from './Card'

const CARD_VARS: [string, string] = ['--rx', '--ry']

/** The twenty cards. Pick a type, and the deck turns over every card that does not match. */
export default function Deck() {
  const [filter, setFilter] = useState<Filter | 'all'>('all')
  const label = filters.find((f) => f.id === filter)!.label
  const hits = projects.filter((p) => filter === 'all' || p.tools.includes(filter)).length

  // 3D: each card tilts under the pointer
  const onMove = (e: React.PointerEvent<HTMLLIElement>) => {
    if (finePointer() && !reducedMotion()) tilt(e.currentTarget, e, CARD_VARS, [16, 18])
  }
  const onLeave = (e: React.PointerEvent<HTMLLIElement>) => untilt(e.currentTarget, CARD_VARS)

  return (
    <>
      <div className="filter rise" role="group" aria-label="Filter the projects by tool" style={{ '--d': '140ms' } as React.CSSProperties}>
        {filters.map((f) => (
          <button key={f.id} className="chip" type="button" aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}>
            {f.label}
          </button>
        ))}
      </div>
      <p className="status" id="deck-status" aria-live="polite">
        {filter === 'all' ? (
          <><b>20 cards</b> face up, from jQuery to Next.js.</>
        ) : (
          <><b>{hits} {hits === 1 ? 'card' : 'cards'}</b> face up for {label}. The rest are face down.</>
        )}
      </p>
      <ul className="deck" role="list">
        {projects.map((p, i) => {
          // the "down" state is an attribute, so React never rewrites the class that the scroll-in animation adds
          const down = filter !== 'all' && !p.tools.includes(filter)
          return (
            <li
              key={p.name}
              className={`slot ${p.tint}${p.retired ? ' retired' : ''}`}
              data-down={down || undefined}
              style={{ '--i': i } as React.CSSProperties}
              onPointerMove={onMove}
              onPointerLeave={onLeave}
            >
              {p.retired ? (
                <div className="slot-link is-retired">
                  <Card project={p} />
                </div>
              ) : (
                <a className="slot-link" href={p.href} target="_blank" rel="noopener">
                  <Card project={p} />
                </a>
              )}
            </li>
          )
        })}
      </ul>
    </>
  )
}
