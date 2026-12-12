'use client'

import { load, save } from './root'

// Button sounds: multi-sampled clicks from button-sounds by Josh W. Comeau (MIT).
// Each file holds numbered samples: sample n presses at n s (190 ms) and releases at n + 0.2 s (790 ms).

const SAMPLES = { 'ps5-snappy': 8, 'carson-microflip': 5, 'synth-on': 8, 'synth-off': 8, 'tonal-on': 4, 'tonal-off': 4 }
type Sample = keyof typeof SAMPLES
const VOL = 0.35

let ctx: AudioContext | null = null
let gain: GainNode | null = null
const bufs: Partial<Record<Sample, AudioBuffer>> = {}
let ready = false

/* The on/off switch, as a tiny store that React can subscribe to. */
let on: boolean | null = null
const listeners = new Set<() => void>()

export function soundsOn() {
  if (on === null) on = load('sounds') === 'on'
  return on
}

export function setSoundsOn(value: boolean) {
  on = value
  if (value) loadSounds()
  save('sounds', value ? 'on' : 'off')
  listeners.forEach((l) => l())
}

export function subscribeSounds(l: () => void) {
  listeners.add(l)
  return () => listeners.delete(l)
}

function audioContext() {
  const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
  return AC ? new AC() : null
}

/** Fetch and decode the samples. Runs once, on the first sign of a visitor. */
export function loadSounds() {
  if (ready) return
  ready = true
  ctx = audioContext()
  if (!ctx) return
  gain = ctx.createGain()
  gain.gain.value = VOL
  gain.connect(ctx.destination)
  for (const n of Object.keys(SAMPLES) as Sample[]) {
    fetch(`/assets/sounds/${n}.mp3`)
      .then((r) => r.arrayBuffer())
      .then((b) => ctx!.decodeAudioData(b))
      .then((b) => { bufs[n] = b })
      .catch(() => {})
  }
}

export function play(n: Sample, part: 'down' | 'up', force = false) {
  if (!(soundsOn() || force)) return
  loadSounds()
  if (!ctx || !gain) return
  if (ctx.state === 'suspended') ctx.resume()
  const buf = bufs[n]
  if (!buf) return
  const k = 1 + Math.floor(Math.random() * SAMPLES[n])
  const src = ctx.createBufferSource()
  src.buffer = buf
  src.connect(gain)
  src.start(0, part === 'down' ? k : k + 0.2, part === 'down' ? 0.19 : 0.79)
}

export function soundFor(el: Element): Sample {
  if (el.classList.contains('sound-toggle')) return soundsOn() ? 'tonal-off' : 'tonal-on'
  if (el.classList.contains('theme-toggle')) return el.getAttribute('aria-pressed') === 'true' ? 'synth-off' : 'synth-on'
  if (el.classList.contains('hand-pick') || el.classList.contains('chip')) return 'carson-microflip' // cards turning over
  return 'ps5-snappy'
}

export const SOUND_TARGETS = '.btn, .theme-toggle, .chip, .hand-pick, .cl, .text-link, a[href^="#"]'

/** A two-note chiptune for 16-bit mode: up for on, down for off. It follows the sound switch. */
let chipCtx: AudioContext | null = null
export function chime(turnOn: boolean) {
  if (!soundsOn()) return
  chipCtx ??= audioContext()
  if (!chipCtx) return
  if (chipCtx.state === 'suspended') chipCtx.resume()
  const notes = turnOn ? [988, 1319] : [1319, 659]
  const t = chipCtx.currentTime
  notes.forEach((f, i) => {
    const o = chipCtx!.createOscillator()
    const g = chipCtx!.createGain()
    const t0 = t + i * 0.09
    const len = i ? 0.32 : 0.09
    o.type = 'square'
    o.frequency.value = f
    g.gain.setValueAtTime(0.06, t0)
    g.gain.exponentialRampToValueAtTime(0.001, t0 + len)
    o.connect(g)
    g.connect(chipCtx!.destination)
    o.start(t0)
    o.stop(t0 + len)
  })
}
