import Image from 'next/image'
import type { Project } from '../data'

const drawings = {
  book: 'M32 18Q19 10 6 15v35q13-5 26 3 13-8 26-3V15q-13-5-26 3v35M13 24l11 2m-11 7 11 2m16-9 11-2m-11 11 11-2',
  pages: 'M17 8h36v43H17zM9 16v43h36M24 16h22v13H24zM24 36h8v8h-8zm15 0h7v8h-7z',
  browser: 'M6 12h52v40H6zM6 23h52M13 17h1m6 0h1m6 0h1M25 32l-6 6 6 6m14-12 6 6-6 6',
  puck: 'M12 6h40v52H12zM12 32h40M24 32a8 8 0 1 0 16 0 8 8 0 1 0-16 0M19 17h6m14 30h6',
  record: 'M14 8h38v48H14zM8 18h12M8 32h12M8 46h12M35 42l-11-11a6.5 6.5 0 0 1 11-7 6.5 6.5 0 0 1 11 7z',
  mail: 'M6 15h52v34H6zM6 15l26 21 26-21M6 49l18-19m16 0 18 19',
}

/** A trading card: the project on the front, Mark's mark on the back. */
export default function Card({ project: p, lazy = true, linked = false }: { project: Project; lazy?: boolean; linked?: boolean }) {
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
              <svg viewBox="0 0 64 64" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                {p.drawn && <path d={drawings[p.drawn]} />}
              </svg>
            </span>
          )}
          <span className="c-move">{p.move}</span>
          <span className="c-foot">
            <span>{p.stack}</span>
            <span className="c-status">{p.retired ? 'Retired' : linked ? 'Open ↗' : 'Live'}</span>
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
