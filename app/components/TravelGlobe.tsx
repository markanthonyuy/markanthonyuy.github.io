'use client'

import { useEffect, useLayoutEffect, useRef, useState, type PointerEvent } from 'react'
import type { FeatureCollection } from 'geojson'
import { travels, type Destination } from '../data'
import { destinationAt, drawGlobe, type Center } from '../lib/globe'
import { reducedMotion, useRootAttr } from '../lib/root'

const wrap = (lon: number) => lon - 360 * Math.round(lon / 360)

export default function TravelGlobe() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const center = useRef<Center>([121, 16])
  const drag = useRef<{ start: Center; from: Center; moved: boolean } | null>(null)
  const space = useRootAttr('data-theme') === 'space'
  const [world, setWorld] = useState<FeatureCollection>()
  const [error, setError] = useState(false)
  const [selected, setSelected] = useState<Destination>()
  const [hovered, setHovered] = useState<Destination>()
  const [spinning, setSpinning] = useState(() => !reducedMotion())
  const [overGlobe, setOverGlobe] = useState(false)

  useEffect(() => {
    const controller = new AbortController()
    fetch('/assets/world.json', { signal: controller.signal, priority: 'low' })
      .then(response => {
        if (!response.ok) throw new Error(response.statusText)
        return response.json()
      })
      .then(setWorld)
      .catch(() => { if (!controller.signal.aborted) setError(true) })
    return () => controller.abort()
  }, [])

  useLayoutEffect(() => {
    const surface = canvas.current
    const ctx = surface?.getContext('2d')
    if (!surface || !ctx || !world) return

    // Paint the first frame behind the desk. Only animate while the globe is visible.
    drawGlobe(ctx, world, center.current, space, selected)
    let frame = 0
    let last = 0
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    const draw = (time: number) => {
      const dt = Math.min(64, time - last)
      if (last && dt < 32) {
        frame = requestAnimationFrame(draw)
        return
      }
      last = time
      const [lon, lat] = center.current
      let moving = false
      if (selected) {
        // Cross the date line by the shorter route.
        const dx = wrap(selected.center[0] - lon)
        const dy = selected.center[1] - lat
        moving = !motion.matches && Math.hypot(dx, dy) > 0.1
        const step = 1 - Math.exp(-dt / 145)
        center.current = moving ? [wrap(lon + dx * step), lat + dy * step] : selected.center
      } else if (spinning && !overGlobe && !motion.matches) {
        center.current = [wrap(lon - dt * 0.004), lat]
        moving = true
      }
      drawGlobe(ctx, world, center.current, space, selected)
      if (moving) frame = requestAnimationFrame(draw)
    }
    let visible = false
    const start = () => {
      cancelAnimationFrame(frame)
      last = 0
      if (visible) frame = requestAnimationFrame(draw)
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      start()
    })
    observer.observe(surface)
    motion.addEventListener('change', start)
    return () => {
      observer.disconnect()
      motion.removeEventListener('change', start)
      cancelAnimationFrame(frame)
    }
  }, [world, space, selected, spinning, overGlobe])

  function focus(place: Destination) {
    setSelected(place)
    setHovered(undefined)
    setSpinning(false)
  }

  function point(e: PointerEvent<HTMLCanvasElement>): Center {
    const box = e.currentTarget.getBoundingClientRect()
    return [(e.clientX - box.left) * 400 / box.width, (e.clientY - box.top) * 400 / box.height]
  }

  function move(e: PointerEvent<HTMLCanvasElement>) {
    if (!world || !e.isPrimary) return
    const pos = point(e)
    const gesture = drag.current
    if (!gesture) {
      if (e.pointerType === 'mouse') setHovered(destinationAt(world, center.current, pos))
      return
    }
    const dx = pos[0] - gesture.start[0]
    const dy = pos[1] - gesture.start[1]
    if (!gesture.moved && Math.hypot(dx, dy) < 4) return
    gesture.moved = true
    setSelected(undefined)
    const lon = gesture.from[0] - dx * 0.4
    center.current = [wrap(lon), Math.max(-80, Math.min(80, gesture.from[1] + dy * 0.4))]
    const ctx = e.currentTarget.getContext('2d')
    if (ctx) drawGlobe(ctx, world, center.current, space)
  }

  if (!world && !error) return <div className="globe-loading" role="status" aria-label="Loading travel globe" />

  const label = hovered ?? selected
  return (
    <figure className="travel">
      <figcaption>
        <strong>{travels.length} destinations · 3 continents</strong>
        <span>Collecting memories with Bev, Uno and Una.</span>
      </figcaption>
      {error ? <p role="status">The map could not load. Our destinations are listed below.</p> : (
        <div className="globe-stage">
          <canvas
            className="globe" ref={canvas} width="800" height="800"
            aria-label="Globe with our family destinations highlighted. Select a destination below to center it."
            onPointerEnter={e => setOverGlobe(e.pointerType === 'mouse')}
            onPointerLeave={() => { setOverGlobe(false); setHovered(undefined) }}
            onPointerDown={e => {
              if (!e.isPrimary || e.button !== 0) return
              e.currentTarget.setPointerCapture(e.pointerId)
              drag.current = { start: point(e), from: center.current, moved: false }
              setSpinning(false)
              setHovered(undefined)
            }}
            onPointerMove={move}
            onPointerUp={e => {
              if (!e.isPrimary || !drag.current || !world) return
              const place = !drag.current.moved && destinationAt(world, center.current, point(e))
              if (place) focus(place)
              drag.current = null
            }}
            onLostPointerCapture={() => { drag.current = null }}
          />
          <output>{label ? `${label.flag} ${label.name}` : 'Drag to rotate'}</output>
          <button type="button" className="spin" aria-label={spinning ? 'Pause rotation' : 'Start rotation'}
            onClick={() => { setSelected(undefined); setSpinning(!spinning) }}>
            <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden="true">
              <path d={spinning ? 'M2 1h4v14H2zm8 0h4v14h-4z' : 'M3 1l11 7-11 7z'} />
            </svg>
          </button>
        </div>
      )}
      <ul className="destinations" aria-label="Places we have visited">
        {travels.map(place => (
          <li key={place.id}>
            <button type="button" disabled={!world} aria-pressed={selected === place}
              onClick={e => {
                focus(place)
                if (e.detail) canvas.current?.scrollIntoView({ block: 'nearest' })
              }}
            >
              <span aria-hidden="true">{place.flag}</span> {place.name}
            </button>
          </li>
        ))}
      </ul>
    </figure>
  )
}
