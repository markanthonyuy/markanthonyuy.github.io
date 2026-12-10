'use client'

import { useSyncExternalStore } from 'react'

// The theme (data-theme) and 16-bit mode (data-pixel) live on <html>.
// A small script in the layout sets them before the first paint, so the page never flashes.
// Components read them with useRootAttr and change them with setRootAttr.

type RootAttr = 'data-theme' | 'data-pixel'

function subscribe(onChange: () => void) {
  const mo = new MutationObserver(onChange)
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'data-pixel'] })
  return () => mo.disconnect()
}

export function useRootAttr(name: RootAttr): string | null {
  return useSyncExternalStore(
    subscribe,
    () => document.documentElement.getAttribute(name),
    () => null,
  )
}

export function setRootAttr(name: RootAttr, value: string | null) {
  if (value === null) document.documentElement.removeAttribute(name)
  else document.documentElement.setAttribute(name, value)
}

export function save(key: string, value: string) {
  try {
    localStorage.setItem(key, value)
  } catch {}
}

export function load(key: string): string | null {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}

export const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches
export const finePointer = () => matchMedia('(hover: hover) and (pointer: fine)').matches

/** Tilt an element under the pointer by setting two CSS variables on it. */
export function tilt(el: HTMLElement, e: { clientX: number; clientY: number }, vars: [string, string], amount: [number, number]) {
  const r = el.getBoundingClientRect()
  const x = (e.clientX - r.left) / r.width - 0.5
  const y = (e.clientY - r.top) / r.height - 0.5
  el.style.setProperty(vars[0], (y * -amount[0]).toFixed(2) + 'deg')
  el.style.setProperty(vars[1], (x * amount[1]).toFixed(2) + 'deg')
}

export function untilt(el: HTMLElement, vars: [string, string]) {
  el.style.setProperty(vars[0], '0deg')
  el.style.setProperty(vars[1], '0deg')
}
