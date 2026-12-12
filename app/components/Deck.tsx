'use client'

import { useState } from 'react'
import { filters, projects, selectProjects, views, type Selection } from '../data'
import { finePointer, reducedMotion, tilt, untilt } from '../lib/root'
import Card from './Card'

const CARD_VARS: [string, string] = ['--rx', '--ry']

export default function Deck() {
  const [selection, setSelection] = useState<Selection>('featured')
  const visible = selectProjects(selection)
  const tool = filters.find(f => f.id === selection)

  // 3D: each card tilts under the pointer
  const onMove = (e: React.PointerEvent<HTMLLIElement>) => {
    if (finePointer() && !reducedMotion()) tilt(e.currentTarget, e, CARD_VARS, [16, 18])
  }
  const onLeave = (e: React.PointerEvent<HTMLLIElement>) => untilt(e.currentTarget, CARD_VARS)

  return (
    <>
      <div className="filter rise" role="group" aria-label="Browse side projects">
        {views.map(view => (
          <button key={view.id} className="chip" type="button" aria-pressed={selection === view.id} onClick={() => setSelection(view.id)}>
            {view.label}
          </button>
        ))}
        <select className="chip" aria-label="Filter all projects by tool" value={tool?.id ?? 'all'}
          onChange={e => setSelection(e.target.value as Selection)}>
          <option value="all">All tools</option>
          {filters.map(f => <option key={f.id} value={f.id}>{f.label}</option>)}
        </select>
        <p className="status" aria-live="polite">
          {visible.length} of {projects.length} cards{tool && ` · ${tool.label}`}
        </p>
      </div>
      <ul className="deck" role="list">
        {projects.map(p => (
          <li
            key={p.name}
            className={`slot ${p.tint}${p.retired ? ' retired' : ''}`}
            hidden={!visible.includes(p)}
            onPointerMove={p.retired ? undefined : onMove}
            onPointerLeave={onLeave}
          >
            {p.retired ? (
              <div className="slot-link is-retired">
                <Card project={p} />
              </div>
            ) : (
              <a className="slot-link" href={p.href} target="_blank" rel="noopener">
                <Card project={p} linked />
              </a>
            )}
          </li>
        ))}
      </ul>
    </>
  )
}
