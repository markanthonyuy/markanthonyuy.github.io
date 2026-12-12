import type { Metadata, Viewport } from 'next'
import { Pixelify_Sans, Schibsted_Grotesk } from 'next/font/google'
import './globals.css'

const sans = Schibsted_Grotesk({ subsets: ['latin'], weight: ['400', '600', '800'], variable: '--font-sans' })
// 16-bit mode only: without preload, the browser fetches it the first time the mode is on
const pixel = Pixelify_Sans({ subsets: ['latin'], weight: ['400', '700'], variable: '--font-pixel', preload: false })

export const metadata: Metadata = {
  metadataBase: new URL('https://markanthonyuy.com'),
  title: 'Mark Anthony Uy — Senior Front-end Engineer',
  description:
    'Mark Anthony Uy, Mac to most people. Senior front-end engineer building websites and mobile apps. Explore client work, 20 side projects and a career that started in 2010.',
  icons: { icon: '/assets/me.jpg' },
}

export const viewport: Viewport = {
  themeColor: '#ffd23f',
}

// Runs before the first paint: picks the saved theme (or the system one) and 16-bit mode, so the page never flashes.
const boot = `(function(){var r=document.documentElement,t=null,p=null;r.classList.add('js');
try{t=localStorage.getItem('theme');p=localStorage.getItem('pixel')}catch(e){}
if(!t)t=matchMedia('(prefers-color-scheme: dark)').matches?'space':'day';
r.setAttribute('data-theme',t);if(p==='on')r.setAttribute('data-pixel','on')})()`

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${pixel.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
      </head>
      <body>{children}</body>
    </html>
  )
}
