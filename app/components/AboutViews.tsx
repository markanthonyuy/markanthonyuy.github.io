'use client'

import dynamic from 'next/dynamic'
import { useRef, useState } from 'react'
import Desk from './Desk'

const TravelGlobe = dynamic(() => import('./TravelGlobe'), {
  ssr: false,
  loading: () => <div className="globe-loading" role="status" aria-label="Loading travel globe" />,
})

export default function AboutViews() {
  const [travel, setTravel] = useState(false)
  const travelButton = useRef<HTMLButtonElement>(null)

  function openTravel() {
    setTravel(true)
    travelButton.current?.focus()
  }

  return (
    <div className="about-views rise" id="about-views">
      <div className="view-switch" role="group" aria-label="About me">
        <button type="button" aria-pressed={!travel} onClick={() => setTravel(false)}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="2" y="4" width="20" height="13" rx="2" />
            <path d="M12 17v4m-5 0h10" />
          </svg>
          My desk
        </button>
        <button ref={travelButton} type="button" aria-pressed={travel} onClick={openTravel}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="10" />
            <ellipse cx="12" cy="12" rx="4" ry="10" />
            <path d="M2 12h20" />
          </svg>
          Travel globe
        </button>
      </div>
      <div hidden={travel}><Desk onTravel={openTravel} /></div>
      <div hidden={!travel}><TravelGlobe /></div>
    </div>
  )
}
