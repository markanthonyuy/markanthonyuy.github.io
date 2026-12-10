'use client'

import { useEffect, useRef } from 'react'
import { finePointer, reducedMotion, useRootAttr } from '../lib/root'

type Star = { x: number; y: number; z: number; r: number; p: number; gold: boolean; tw: boolean; sp: number; base: number }
type Shot = { x: number; y: number; dx: number; dy: number; v: number; len: number; t0: number; life: number }

/** Space mode: a starfield in three depths, a rare shooting star, and a planet that drifts with the pointer. */
export default function Starfield() {
  const ref = useRef<HTMLCanvasElement>(null)
  const space = useRootAttr('data-theme') === 'space'

  useEffect(() => {
    const cv = ref.current
    const ctx = cv?.getContext('2d')
    if (!cv || !ctx) return
    if (!space) {
      ctx.clearRect(0, 0, cv.width, cv.height)
      return
    }
    const root = document.documentElement
    const planet = document.querySelector<HTMLElement>('.planet')
    const reduce = reducedMotion()
    let list: Star[] = []
    let w = 0, h = 0, dpr = 1, raf = 0, px = 0, py = 0, tx = 0, ty = 0
    // a rare shooting star: one at a time, every 7 to 18 seconds
    let shot: Shot | null = null, nextShot = 0

    function launch(t: number) {
      const ang = ((20 + Math.random() * 25) * Math.PI) / 180, dir = Math.random() < 0.5 ? 1 : -1
      shot = { x: w * (0.15 + Math.random() * 0.7), y: h * Math.random() * 0.45, dx: Math.cos(ang) * dir, dy: Math.sin(ang),
        v: 0.5 + Math.random() * 0.3, len: 70 + Math.random() * 60, t0: t, life: 900 + Math.random() * 500 }
    }
    function drawShot(t: number) {
      if (!nextShot) nextShot = t + 4000 + Math.random() * 6000
      if (!shot && t > nextShot) launch(t)
      if (!shot) return
      const e = (t - shot.t0) / shot.life
      if (e >= 1) { shot = null; nextShot = t + 7000 + Math.random() * 11000; return }
      const d = (t - shot.t0) * shot.v, hx = shot.x + shot.dx * d, hy = shot.y + shot.dy * d
      const fade = Math.sin(Math.PI * e) * 0.7, seg = 10
      ctx!.strokeStyle = '#eef0ff'
      ctx!.lineCap = 'round'
      for (let j = 0; j < seg; j++) {
        const a0 = j / seg, a1 = (j + 1) / seg
        ctx!.globalAlpha = fade * (1 - a0) * (1 - a0)
        ctx!.lineWidth = 1.4 * (1 - a0) + 0.3
        ctx!.beginPath()
        ctx!.moveTo(hx - shot.dx * shot.len * a0, hy - shot.dy * shot.len * a0)
        ctx!.lineTo(hx - shot.dx * shot.len * a1, hy - shot.dy * shot.len * a1)
        ctx!.stroke()
      }
    }
    function seed() {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = window.innerWidth
      h = window.innerHeight
      cv!.width = w * dpr
      cv!.height = h * dpr
      const n = Math.round((w * h) / 2600)
      list = []
      for (let i = 0; i < n; i++) {
        const z = Math.random()
        list.push({ x: Math.random() * w, y: Math.random() * h * 3, z, r: 0.4 + z * 1.4, p: Math.random() * 6.28, gold: Math.random() < 0.06,
          tw: Math.random() < 0.18, sp: 1400 + Math.random() * 2600, base: 0.55 + z * 0.4 })
      }
    }
    function frame(t: number) {
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx!.clearRect(0, 0, w, h)
      px += (tx - px) * 0.05
      py += (ty - py) * 0.05
      const sy = window.scrollY, pix = root.getAttribute('data-pixel') === 'on'
      // the planet is far away: it drifts against the pointer and lags behind the scroll
      if (planet && sy < h * 1.5) {
        planet.style.setProperty('--plx', (-px * 28).toFixed(1) + 'px')
        planet.style.setProperty('--ply', (-py * 18 + sy * 0.35).toFixed(1) + 'px')
      }
      for (const s of list) {
        const depth = 0.08 + s.z * 0.5
        let x = (s.x + px * depth * 30) % w, y = (s.y - sy * depth) % (h * 3)
        if (y < 0) y += h * 3
        if (x < 0) x += w
        if (y > h) continue
        // most stars hold still; about one in six breathes slowly, each at its own pace
        const k = !reduce && s.tw ? (Math.sin(t / s.sp + s.p) + 1) / 2 : 0.5
        ctx!.globalAlpha = s.tw ? 0.35 + 0.65 * k : s.base
        ctx!.fillStyle = s.gold ? '#ffd23f' : '#eef0ff'
        if (pix) {
          const q = s.z > 0.6 ? 4 : 2
          ctx!.fillRect(Math.round(x / 4) * 4, Math.round(y / 4) * 4, q, q)
        } else {
          ctx!.beginPath()
          ctx!.arc(x, y, s.r, 0, 6.283)
          ctx!.fill()
        }
        // the brightest twinklers show a faint cross of light at their peak
        if (!pix && s.tw && s.z > 0.6 && k > 0.8) {
          const len = s.r * (2 + (6 * (k - 0.8)) / 0.2)
          ctx!.globalAlpha = ((k - 0.8) / 0.2) * 0.5
          ctx!.fillRect(x - len, y - 0.35, len * 2, 0.7)
          ctx!.fillRect(x - 0.35, y - len, 0.7, len * 2)
        }
      }
      if (!reduce) drawShot(t)
      ctx!.globalAlpha = 1
      if (!reduce) raf = requestAnimationFrame(frame)
    }
    const draw = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(frame)
    }
    const resize = () => { seed(); draw() }
    const scroll = () => requestAnimationFrame(frame)
    const pointer = (e: PointerEvent) => { tx = e.clientX / w - 0.5; ty = e.clientY / h - 0.5 }

    seed()
    draw()
    addEventListener('resize', resize)
    if (reduce) addEventListener('scroll', scroll, { passive: true })
    if (finePointer()) addEventListener('pointermove', pointer)
    return () => {
      cancelAnimationFrame(raf)
      removeEventListener('resize', resize)
      removeEventListener('scroll', scroll)
      removeEventListener('pointermove', pointer)
    }
  }, [space])

  return <canvas className="stars" aria-hidden="true" ref={ref}></canvas>
}
