'use client'

import { useSyncExternalStore } from 'react'

// The address is assembled in the browser, so it never sits whole in the page source for scrapers to read.
const address = () => ['uy', 'macmac'].reverse().join('.') + String.fromCharCode(64) + ['com', 'gmail'].reverse().join('.')
const SPELLED = 'macmac.uy [at] gmail [dot] com'
const noop = () => () => {}

/** A mail link. Without children it shows the address, spelled out until the browser builds it. */
export default function MailLink({ className, children }: { className?: string; children?: React.ReactNode }) {
  const addr = useSyncExternalStore(noop, address, () => null)
  return (
    <a className={className} href={addr ? `mailto:${addr}?subject=Hello%20Mark` : '#contact'}>
      {children ?? addr ?? SPELLED}
    </a>
  )
}
