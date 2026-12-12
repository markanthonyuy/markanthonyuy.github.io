'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { handCards } from '../data'
import { finePointer, reducedMotion, tilt, untilt } from '../lib/root'
import Card from './Card'

const HAND_VARS: [string, string] = ['--hx', '--hy']

/** Mark's card in front, three project cards fanned behind. Pick a card to bring it to the front. */
export default function Hand() {
  const hand = useRef<HTMLDivElement>(null)
  // pos[i] is where card i sits: 0 is the front. Card 0 is Mark's card.
  const [pos, setPos] = useState([0, 1, 2, 3])

  // 3D: the hand follows the pointer anywhere over the hero
  useEffect(() => {
    const el = hand.current
    const hero = el?.closest<HTMLElement>('.hero')
    if (!el || !hero || !finePointer() || reducedMotion()) return
    // a gentle lean: at most 2.5° up/down and 4° left/right
    const move = (e: PointerEvent) => tilt(el, e, HAND_VARS, [5, 8])
    const leave = () => untilt(el, HAND_VARS)
    hero.addEventListener('pointermove', move)
    hero.addEventListener('pointerleave', leave)
    return () => {
      hero.removeEventListener('pointermove', move)
      hero.removeEventListener('pointerleave', leave)
    }
  }, [])

  function pick(i: number) {
    if (pos[i] === 0) return
    setPos((p) => p.map((v, j) => (j === i ? 0 : v === 0 ? p[i] : v)))
  }

  return (
    <div className="hand-stage" role="group" aria-label="A hand of four trading cards. Pick a card to bring it to the front.">
      <span className="planet" aria-hidden="true">
        <span className="ring"></span>
      </span>
      <div className="hand" ref={hand}>
        <ul className="hand-back" role="list">
          {handCards.map((p, k) => (
            <li key={p.name} className="slot t-next" data-pos={pos[k + 1]}>
              <button
                type="button"
                className="slot-link hand-pick"
                aria-label={`Bring ${p.name} to the front`}
                aria-pressed={pos[k + 1] === 0}
                onClick={() => pick(k + 1)}
              >
                <Card project={p} lazy={false} />
              </button>
            </li>
          ))}
        </ul>
        <div className="slot mac-card t-mac" data-pos={pos[0]}>
          <button
            type="button"
            className="slot-link hand-pick"
            aria-label="Bring Mark Uy to the front"
            aria-pressed={pos[0] === 0}
            onClick={() => pick(0)}
          >
            <span className="card">
              <span className="face front">
                <span className="paper">
                  <span className="c-top">
                    <span className="c-name">Mark Uy</span>
                    <span className="c-type">Front-end</span>
                  </span>
                  <span className="art art-photo">
                    <Image src="/assets/me.jpg" width={400} height={400} alt="Mark Anthony Uy in a dark suit, smiling" preload />
                  </span>
                  <span className="stats">
                    <span><b>Stack</b> React &amp; TypeScript</span>
                    <span><b>Off duty</b> NBA &amp; Dota 2</span>
                    <span><b>Power-up</b> Curiosity</span>
                  </span>
                </span>
              </span>
              <span className="face back" aria-hidden="true">
                <span className="b-mark">Mark Uy</span>
              </span>
            </span>
          </button>
        </div>
      </div>
      <span className="hand-hint" aria-hidden="true">
        Pick a card
        <svg viewBox="0 0 44 28" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M2 22Q32 29 38 4m-10 7 10-8 4 12" />
        </svg>
      </span>
    </div>
  )
}
