import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="frame" style={{ minHeight: '70vh', display: 'grid', placeContent: 'center', textAlign: 'center', gap: '1rem' }}>
      <h1 className="h2">This card is not in the deck</h1>
      <p><Link className="btn" href="/">Back to markanthonyuy.com</Link></p>
    </main>
  )
}
