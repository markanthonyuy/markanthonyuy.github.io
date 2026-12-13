import Image from 'next/image'
import AboutViews from './components/AboutViews'
import CareerRail from './components/CareerRail'
import Deck from './components/Deck'
import Hand from './components/Hand'
import HoloJob from './components/HoloJob'
import MailLink from './components/MailLink'
import MobileMenu from './components/MobileMenu'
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

const links = (
  <>
    <a href="#featured">Work</a>
    <a href="#work">Deck</a>
    <a href="#career">Career</a>
    <a href="#tools">Tools</a>
    <a href="#about">About</a>
    <a href="#contact">Contact</a>
  </>
)

const scallop = (path: string, className = 'scallop') => (
  <svg className={className} viewBox="0 0 120 5" preserveAspectRatio="none" aria-hidden="true">
    <path d={path} />
  </svg>
)

export default function Home() {
  return (
    <>
      <a className="skip" href="#featured">Skip to the projects</a>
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
            <div className="sections">{links}</div>
            <SoundToggle />
            <ThemeToggle />
            <MobileMenu>{links}</MobileMenu>
          </div>
        </nav>

        <div className="hero-body frame">
          <div className="hero-text">
            <h1 className="rise">Mark Anthony&nbsp;Uy</h1>
            <p className="hero-lead rise" style={d(90)}>Senior Front-end Engineer building websites and mobile apps. <span>On the web since 2010. Still curious.</span></p>
            <div className="hero-actions rise" style={d(180)}>
              <a className="btn btn-big" href="#featured">Explore my work <span aria-hidden="true">↓</span></a>
              <MailLink className="text-link">Email me</MailLink>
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
        <section className="featured frame" id="featured" aria-labelledby="featured-title">
          <h2 className="h2 rise" id="featured-title">Featured work</h2>
          <ul className="pro" role="list">
            {clientWork.map(c => (
              <li key={c.name} className="pro-card rise">
                {c.image && <Image src={c.image} alt={c.alt} width={1100} height={720} />}
                <p className="pro-role">{c.role}</p>
                <h3>{c.name}</h3>
                <p>{c.text}</p>
                <p className="pro-tags">{c.tags}</p>
                <a href={c.href} {...ext}>{c.link} <span aria-hidden="true">↗</span></a>
              </li>
            ))}
          </ul>
        </section>

        <section className="work" id="work" aria-labelledby="work-title">
          <div className="frame">
            <div className="work-head">
              <h2 className="h2 rise" id="work-title">The side project deck</h2>
              <p className="rise" style={d(80)}>I learn new tools by building things. Here are 20 experiments, from a jQuery tooltip to a Next.js manga reader.</p>
            </div>
            <Deck />
            <p className="deck-note"><a href={socials.github} {...ext}>More code on GitHub ↗</a></p>
          </div>
        </section>

        <section className="career" id="career" aria-labelledby="career-title">
          <div className="frame">
            <div className="career-head">
              <h2 className="h2 rise" id="career-title">Seven teams since 2010</h2>
              <p className="rise" style={d(80)}>I started by turning Photoshop designs into HTML at Simplex. Today I lead releases at Reckon and work remotely.</p>
            </div>
            <div className="career-body" style={{ '--teams': jobs.length } as React.CSSProperties}>
              <CareerRail />
              <ol className="jobs" role="list">
                {jobs.map((j) => {
                  const description = (
                    <>
                      <ul className="j-did">{j.did.map(t => <li key={t}>{t}</li>)}</ul>
                      <p className="j-tags">{j.tags}</p>
                    </>
                  )
                  return j.now ? (
                    <HoloJob key={j.id} id={j.id}>
                      <p className="j-when">{j.when}</p>
                      <div className="j-who"><h3>{j.company}</h3><p>{j.role}</p></div>
                      {description}
                    </HoloJob>
                  ) : (
                    <li key={j.id} className="job rise" id={j.id}>
                      <details>
                        <summary>
                          <span className="j-when">{j.when}</span>
                          <strong>{j.company}</strong>
                          <span className="past-role">{j.role}</span>
                        </summary>
                        {description}
                      </details>
                    </li>
                  )
                })}
              </ol>
            </div>
          </div>
        </section>

        <section className="tools frame" id="tools" aria-labelledby="tools-title">
          <div className="tools-head">
            <h2 className="h2 rise" id="tools-title">What I build with</h2>
            <p className="rise" style={d(80)}>My everyday stack for web, mobile, video and automation.</p>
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
              <p>I am Mark Anthony Uy, but most people call me Mac.</p>
              <p>I got my start turning Photoshop designs into HTML. Later, I built websites for Globe and TV5 Network. I still love the details of front-end work, from the way type looks to how fast a page loads.</p>
              <p>I learn best by building something. That habit turned into the 20 side projects in my deck.</p>
              <p>
                I run multiple faceless YouTube channels, including <a className="text-link" href="https://www.youtube.com/@KakakaPH" {...ext}>@KakakaPH</a> and{' '}
                <a className="text-link" href="https://www.youtube.com/@Unti-unti-UU" {...ext}>@Unti-unti-UU</a>.
                My latest question: how much of the work behind each video can I automate with generative AI?
              </p>
              <p>My wife Bev and I love travelling with our kids, Uno and Una, and trying the local food. I also read manga and get lost in ancient history, astronomy and physics.</p>
              <p className="sign">Mac<small>Front-end software engineer, Linux convert since Ubuntu</small></p>
              <div className="stub">
                <span>Write to me</span>
                <MailLink />
              </div>
              {scallop('M0 0a5 5 0 0 0 10 0a5 5 0 0 0 10 0a5 5 0 0 0 10 0a5 5 0 0 0 10 0a5 5 0 0 0 10 0a5 5 0 0 0 10 0a5 5 0 0 0 10 0a5 5 0 0 0 10 0a5 5 0 0 0 10 0a5 5 0 0 0 10 0a5 5 0 0 0 10 0a5 5 0 0 0 10 0Z')}
            </article>
            <AboutViews />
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
                <a className="cl" href={socials.x} {...ext}>X</a>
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

      <a className="to-top" href="#top" aria-label="Back to top" hidden>↑</a>
      <Reveal />
    </>
  )
}
