import Image from 'next/image'
import CareerRail from './components/CareerRail'
import Deck from './components/Deck'
import Hand from './components/Hand'
import HoloJob from './components/HoloJob'
import MailLink from './components/MailLink'
import PixelStamp from './components/PixelStamp'
import Reveal from './components/Reveal'
import Rocket from './components/Rocket'
import SoundToggle from './components/SoundToggle'
import Starfield from './components/Starfield'
import ThemeToggle from './components/ThemeToggle'
import Year from './components/Year'
import { clientWork, facts, jobs, socials, toolGroups } from './data'

/** Entrance delay for a .rise block */
const d = (ms: number) => ({ '--d': `${ms}ms` }) as React.CSSProperties
const ext = { target: '_blank', rel: 'noopener' }

const scallop = (path: string, className = 'scallop') => (
  <svg className={className} viewBox="0 0 120 5" preserveAspectRatio="none" aria-hidden="true">
    <path d={path} />
  </svg>
)

export default function Home() {
  return (
    <>
      <a className="skip" href="#work">Skip to the projects</a>
      <Starfield />
      <svg className="px-defs" width="0" height="0" aria-hidden="true" focusable="false">
        <filter id="px" x="0" y="0" width="1" height="1" colorInterpolationFilters="sRGB">
          <feFlood x="3" y="3" width="1" height="1" />
          <feComposite width="6" height="6" />
          <feTile result="grid" />
          <feComposite in="SourceGraphic" in2="grid" operator="in" />
          <feMorphology operator="dilate" radius="3" />
        </filter>
      </svg>
      <canvas className="px-wipe" aria-hidden="true"></canvas>

      <header className="hero" id="top">
        <nav className="bar frame" aria-label="Main">
          <a className="wordmark" href="#top">Mark Uy<span className="tagline">To infinity and beyond</span></a>
          <div className="bar-links">
            <a href="#work">Work</a>
            <a href="#career">Career</a>
            <a href="#tools">Tools</a>
            <a href="#about">About</a>
            <SoundToggle />
            <ThemeToggle />
            <MailLink className="btn">Email me</MailLink>
          </div>
        </nav>

        <div className="hero-body frame">
          <div className="hero-text">
            <h1 className="rise">Mark Anthony&nbsp;Uy</h1>
            <p className="hero-lead rise" style={d(90)}>A front-end software engineer. 15+ years on the web, and twenty side projects to show for it.</p>
            <div className="hero-actions rise" style={d(180)}>
              <MailLink className="btn btn-big">Email me</MailLink>
              <a className="text-link" href="#work">Open the deck of twenty</a>
            </div>
          </div>
          <Hand />
        </div>

        <ul className="facts frame" role="list">
          {facts.map((f, i) => (
            <li key={f.n} className="rise" style={d(260 + i * 60)}><b>{f.n}</b><span>{f.text}</span></li>
          ))}
        </ul>
      </header>

      <main>
        <section className="work" id="work" aria-labelledby="work-title">
          <div className="frame">
            <div className="work-head">
              <h2 className="h2 rise" id="work-title">Twenty cards, one per tool</h2>
              <p className="rise" style={d(80)}>Every new tool I learn becomes a side project (Pre-AI). Pick a type, and the deck turns over every card that does not match.</p>
            </div>
            <Deck />
            <p className="deck-note">The two retired manga readers used a manga API that went offline. More code is on <a href={socials.github} {...ext}>GitHub</a>.</p>
          </div>
        </section>

        <section className="career" id="career" aria-labelledby="career-title">
          <div className="frame">
            <div className="career-head">
              <h2 className="h2 rise" id="career-title">Seven teams since 2010</h2>
              <p className="rise" style={d(80)}>From PSD-to-HTML at Simplex to release captain at Reckon. Remote and work-from-home only.</p>
            </div>
            <div className="career-body">
              <CareerRail />
              <ol className="jobs" role="list">
                {jobs.map((j) => {
                  const body = (
                    <>
                      <p className="j-when">{j.when}</p>
                      <div className="j-who"><h3>{j.company}</h3><p>{j.role}</p></div>
                      <ul className="j-did">{j.did.map((t) => <li key={t}>{t}</li>)}</ul>
                      <p className="j-tags">{j.tags}</p>
                    </>
                  )
                  return j.now
                    ? <HoloJob key={j.id} id={j.id}>{body}</HoloJob>
                    : <li key={j.id} className="job rise" id={j.id}>{body}</li>
                })}
              </ol>
            </div>

            <h3 className="pro-title rise">Client work</h3>
            <ul className="pro" role="list">
              {clientWork.map((c, i) => (
                <li key={c.name} className="pro-card rise" style={i ? d(i * 60) : undefined}>
                  <p className="pro-role">{c.role}</p>
                  <h4>{c.name}</h4>
                  <p>{c.text}</p>
                  <p className="pro-tags">{c.tags}</p>
                  <p className="pro-links"><a href={c.href} {...ext}>{c.link}</a></p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="tools frame" id="tools" aria-labelledby="tools-title">
          <div className="tools-head">
            <h2 className="h2 rise" id="tools-title">What I build with</h2>
            <p className="rise" style={d(80)}>The types in my deck, the tools I use every day, and the AI that works next to me.</p>
          </div>
          <div className="tool-groups">
            {toolGroups.map((g) => (
              <div key={g.title} className="group rise">
                <h3>{g.title}</h3>
                <ul role="list">
                  {g.items.map((t) => (
                    <li key={t.label}><span className={`pip ${t.pip}`}></span>{t.label}{t.note && <> <small>{t.note}</small></>}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="about" id="about" aria-labelledby="about-title">
          <div className="frame about-grid">
            <article className="letter rise">
              <h2 className="h2" id="about-title">Hello there</h2>
              <p>I am Mark Anthony Uy. Most people call me Mac.</p>
              <p>I started out turning PSDs into HTML. Then I became a software engineer in the BPO industry and built for Globe and TV5 Network.</p>
              <p>My craft is the front-end: colour, contrast, type, motion, and pages that load fast. Every new tool I learn becomes a side project. That is how the deck got to twenty cards.</p>
              <p>Away from the keyboard, I travel with my wife Bev and our kids, Uno and Una. We try the local food, from Philippine beaches to Japan and the Maldives.</p>
              <p>I also watch the NBA and Dota 2 tournaments, read manga, and get lost in ancient history, astronomy and physics.</p>
              <p className="sign">Mac<small>Front-end software engineer, Linux convert since Ubuntu</small></p>
              <div className="stub">
                <span>Write to me</span>
                <MailLink />
              </div>
              {scallop('M0 0a5 5 0 0 0 10 0a5 5 0 0 0 10 0a5 5 0 0 0 10 0a5 5 0 0 0 10 0a5 5 0 0 0 10 0a5 5 0 0 0 10 0a5 5 0 0 0 10 0a5 5 0 0 0 10 0a5 5 0 0 0 10 0a5 5 0 0 0 10 0a5 5 0 0 0 10 0a5 5 0 0 0 10 0Z')}
            </article>
            <figure className="photo rise" style={d(120)}>
              <div className="photo-tilt">
                <Image src="/assets/me.jpg" width={400} height={400} alt="Mark Anthony Uy in a dark suit against a black background" loading="lazy" />
              </div>
              <figcaption>Husband to Bev, dad to Uno and Una.</figcaption>
            </figure>
          </div>
        </section>

        <section className="contact frame" id="contact" aria-labelledby="contact-title">
          <div className="coupon rise">
            <div className="coupon-say">
              <h2 className="h2" id="contact-title">Let’s talk</h2>
              <p>I am not looking for a job right now, but my doors are always open.</p>
            </div>
            <div className="coupon-links">
              <MailLink className="cl cl-main" />
              <a className="cl" href={socials.linkedin} {...ext}>LinkedIn</a>
              <a className="cl" href={socials.github} {...ext}>GitHub</a>
              <div className="cl-row">
                <a className="cl" href={socials.twitter} {...ext}>Twitter</a>
                <a className="cl" href={socials.instagram} {...ext}>Instagram</a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="frame">
          <div className="postcard rise">
            {scallop('M0 5a5 5 0 0 1 10 0a5 5 0 0 1 10 0a5 5 0 0 1 10 0a5 5 0 0 1 10 0a5 5 0 0 1 10 0a5 5 0 0 1 10 0a5 5 0 0 1 10 0a5 5 0 0 1 10 0a5 5 0 0 1 10 0a5 5 0 0 1 10 0a5 5 0 0 1 10 0a5 5 0 0 1 10 0Z', 'scallop top')}
            <div className="pc-say">
              <p className="pc-big">Learning never stops.</p>
              <p>Thanks for looking through the deck. Right now I am babysitting Uno and Una, so a reply can take a day.</p>
            </div>
            <div className="pc-addr">
              <svg className="postmark" viewBox="0 0 220 120" aria-hidden="true">
                <defs><path id="pm-ring" d="M60 60m-38 0a38 38 0 1 1 76 0a38 38 0 1 1-76 0" /></defs>
                <circle cx="60" cy="60" r="50" />
                <circle cx="60" cy="60" r="30" />
                <text className="pm-day"><textPath href="#pm-ring" startOffset="0" textLength="234" lengthAdjust="spacing">MARK UY · 2026 · MARK UY · 2026 · </textPath></text>
                <text className="pm-space"><textPath href="#pm-ring" startOffset="0" textLength="234" lengthAdjust="spacing">SENT FROM SPACE · MARK UY · </textPath></text>
                <path className="pm-mid" d="M60 50l3 7h8l-6 5 2 8-7-4-7 4 2-8-6-5h8z" />
                <path className="pm-wave" d="M116 38q12-8 24 0t24 0t24 0t24 0M116 60q12-8 24 0t24 0t24 0t24 0M116 82q12-8 24 0t24 0t24 0t24 0" />
              </svg>
              <PixelStamp />
              <MailLink />
              <a href="#work">The deck of twenty</a>
              <a href="#career">Career</a>
              <a href="#tools">What I build with</a>
              <a href={socials.github} {...ext}>GitHub</a>
            </div>
            <div className="pc-foot">
              <p className="imprint">Mark Anthony Uy © <span id="year"><Year built={new Date().getFullYear()} /></span></p>
              <Rocket />
            </div>
          </div>
        </div>
      </footer>

      <Reveal />
    </>
  )
}
