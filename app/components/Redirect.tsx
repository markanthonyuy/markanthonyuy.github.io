/** Old v2 pages: send visitors to the matching section of the one-page site. */
export default function Redirect({ to }: { to: string }) {
  return (
    <>
      <meta httpEquiv="refresh" content={`0; url=${to}`} />
      <p style={{ padding: '2rem' }}>
        This page moved. <a href={to}>Go to markanthonyuy.com</a>
      </p>
    </>
  )
}

export const redirectMetadata = { robots: { index: false } }
