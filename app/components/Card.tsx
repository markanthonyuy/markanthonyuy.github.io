import Image from 'next/image'
import type { Project } from '../data'

/** A trading card: the project on the front, Mark's mark on the back. */
export default function Card({ project: p, lazy = true }: { project: Project; lazy?: boolean }) {
  return (
    <span className="card">
      <span className="face front">
        <span className="paper">
          <span className="c-top">
            <span className="c-name">{p.name}</span>
            <span className="c-type">{p.type}</span>
          </span>
          {p.img ? (
            <span className="art">
              <Image src={p.img.src} width={1120} height={700} alt={p.img.alt} loading={lazy ? 'lazy' : 'eager'} />
            </span>
          ) : (
            <span className="art art-drawn" aria-hidden="true">
              <svg viewBox="0 0 100 60">
                <text x="50" y="46" textAnchor="middle">{p.drawn}</text>
              </svg>
            </span>
          )}
          <span className="c-move">{p.move}</span>
          <span className="c-foot">
            <span>{p.stack}</span>
            <span className="c-status">{p.retired ? 'Retired' : 'Live'}</span>
          </span>
        </span>
      </span>
      <span className="face back" aria-hidden="true">
        <span className="b-mark">Mark Uy</span>
        <span className="b-name">{p.name}</span>
        <span className="b-type">{p.type}</span>
      </span>
    </span>
  )
}
