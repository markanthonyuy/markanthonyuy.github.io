'use client'

import { useSyncExternalStore } from 'react'

const noop = () => () => {}

/** This year. The build year shows until the browser takes over. */
export default function Year({ built }: { built: number }) {
  return <>{useSyncExternalStore(noop, () => new Date().getFullYear(), () => built)}</>
}
