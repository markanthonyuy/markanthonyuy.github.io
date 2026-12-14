// All page content lives here. The components only decide how it looks.

export type Filter = 'next' | 'react' | 'framer' | 'serverless' | 'jquery' | 'svelte' | 'js'

export type Project = {
  name: string
  type: string
  /** colour class for the card type, for example t-next */
  tint: string
  /** the filter chips this card answers to */
  tools: Filter[]
  move: string
  stack: string
  href?: string
  img?: { src: string; alt: string }
  drawn?: 'book' | 'pages' | 'browser' | 'puck' | 'record' | 'mail'
  featured?: boolean
  archived?: boolean
  retired?: boolean
}

export const projects: Project[] = [
  { name: 'Randomizer', type: 'JavaScript', tint: 't-js', tools: ['js'], href: 'https://markanthonyuy.com/randomizer/', img: { src: '/assets/work/randomizer.jpg', alt: 'Randomizer: a random team generator form' }, move: 'Splits a list of names into random teams.', stack: 'HTML, CSS, JavaScript' },
  { name: 'Marktip', type: 'jQuery', tint: 't-jquery', tools: ['jquery'], href: 'https://markanthonyuy.com/markTip/', img: { src: '/assets/work/marktip.jpg', alt: 'markTip.js: a jQuery tooltip plugin demo page' }, move: 'A tooltip plugin, with its own demo page.', stack: 'JavaScript, jQuery' },
  { name: 'Libre Manga', type: 'jQuery', tint: 't-jquery', tools: ['jquery'], drawn: 'book', retired: true, move: 'My first manga reader. Its API went offline.', stack: 'HTML, CSS, jQuery' },
  { name: 'Manga Libre', type: 'Backbone', tint: 't-backbone', tools: ['jquery'], drawn: 'pages', retired: true, move: 'The reader again, rebuilt in Backbone.', stack: 'Backbone, jQuery' },
  { name: 'Palitan', type: 'React', tint: 't-react', tools: ['react'], href: 'https://markanthonyuy.com/palitan/', img: { src: '/assets/work/palitan.jpg', alt: 'Palitan: a currency converter from euro to dollar' }, move: 'Converts one currency to another.', stack: 'React' },
  { name: 'Dota 2 Earnings', featured: true, type: 'Next.js', tint: 't-next', tools: ['next', 'framer', 'serverless'], href: 'https://dota2earnings.now.sh/', img: { src: '/assets/work/dota2earn.jpg', alt: 'Dota 2 Earnings: professional players ranked by prize money' }, move: 'Compare pro players by prize money and country.', stack: 'Next.js, Framer Motion, serverless' },
  { name: 'Dota 2 Leaderboards', type: 'Next.js', tint: 't-next', tools: ['next', 'framer', 'serverless'], href: 'https://dota2leaderboards.now.sh/', img: { src: '/assets/work/dota2lb.jpg', alt: 'Dota 2 Leaderboards: players ranked by region' }, move: 'Ranks the best players in each region.', stack: 'Next.js, Framer Motion, serverless' },
  { name: 'Pokemon DB', featured: true, type: 'Next.js', tint: 't-next', tools: ['next', 'framer'], href: 'https://pokedb.now.sh/', img: { src: '/assets/work/pokedb.jpg', alt: 'Pokemon DB showing a Bulbasaur card' }, move: 'Look up any Pokemon and its stats.', stack: 'Next.js, Framer Motion, Sass' },
  { name: 'Cryptomark', type: 'React', tint: 't-react', tools: ['react'], href: 'https://cryptomark.now.sh/', img: { src: '/assets/work/cryptomark.jpg', alt: 'Cryptomark: a live table of cryptocurrency prices' }, move: 'A live table of crypto prices.', stack: 'React, Bulma' },
  { name: 'Philippine UITF', type: 'React', tint: 't-react', tools: ['react'], href: 'https://uitf.now.sh/', img: { src: '/assets/work/uitf.jpg', alt: 'Philippine UITF Listing with a fund picker' }, move: 'Lists and compares Philippine UITF funds.', stack: 'React, Material UI, PWA' },
  { name: 'Covid-19 PH Tracker', type: 'React', tint: 't-react', tools: ['react'], href: 'https://covid-19-ph.vercel.app/', img: { src: '/assets/work/covid.jpg', alt: 'Covid-19 PH Tracker dashboard with case counts' }, move: 'Case counts for the Philippines.', stack: 'React, Tailwind CSS' },
  { name: 'Bingoo', type: 'React', tint: 't-react', tools: ['react', 'framer'], href: 'https://bingoo.now.sh/', img: { src: '/assets/work/bingoo.jpg', alt: 'Bingoo: the start screen of a bingo game' }, move: 'A bingo game for the browser.', stack: 'React, Framer Motion, styled-components' },
  { name: 'This website, v2', type: 'Next.js', tint: 't-next', tools: ['next', 'framer'], retired: true, drawn: 'browser', move: 'An earlier version of this portfolio.', stack: 'Next.js, Framer Motion, PWA' },
  { name: 'Jejenator', featured: true, type: 'Svelte', tint: 't-svelte', tools: ['svelte'], href: 'https://jejenator.netlify.app/', img: { src: '/assets/work/jejenator.jpg', alt: 'Jejenator: a text field that turns words into Jejemon' }, move: 'Turns plain words into Jejemon.', stack: 'Svelte' },
  { name: 'Puck Board Game', type: 'Pug', tint: 't-pug', tools: ['js'], href: 'https://codepen.io/markanthonyuy/pen/qBbNGQJ', drawn: 'puck', archived: true, move: 'A small board game on CodePen.', stack: 'Pug, JavaScript' },
  { name: 'Purple Hacker News', featured: true, type: 'Next.js', tint: 't-next', tools: ['next'], href: 'https://newshacker.vercel.app/', img: { src: '/assets/work/newshacker.jpg', alt: 'The purple Hacker News reader showing top stories' }, move: 'Browse top stories, new posts and jobs.', stack: 'Next.js, styled-components' },
  { name: 'GitHub Jobs', type: 'React', tint: 't-react', tools: ['react', 'serverless'], href: 'https://ghjobs.netlify.app/', img: { src: '/assets/work/ghjobs.jpg', alt: 'GitHub Jobs search over a desk photograph' }, move: 'Searches the GitHub Jobs board.', stack: 'React, Material UI, serverless' },
  { name: 'Manga Go', type: 'Next.js', tint: 't-next', tools: ['next'], href: 'https://mangago.vercel.app/', img: { src: '/assets/work/mangago.jpg', alt: 'Manga Go: a grid of manga titles with page controls' }, move: 'Discover manga on the go.', stack: 'Next.js, Chakra UI, Valtio' },
  { name: 'Uno’s Records', type: 'Next.js', tint: 't-next', tools: ['next', 'framer'], href: 'https://uno-records.vercel.app/', drawn: 'record', move: 'A record book for my son, Uno.', stack: 'Next.js, Framer Motion' },
  { name: 'Uno’s Baptism', type: 'Next.js', tint: 't-next', tools: ['next'], href: 'https://uno-baptism.vercel.app/', drawn: 'mail', move: 'The invitation site for Uno’s baptism.', stack: 'Next.js, Cloudinary' },
]

/** The three cards fanned behind Mark's card in the hero. */
export const handCards: Project[] = ['Pokemon DB', 'Manga Go', 'Purple Hacker News'].map(
  (name) => projects.find((p) => p.name === name)!,
)

export const views = [
  { id: 'featured', label: 'Featured' },
  { id: 'all', label: 'All projects' },
  { id: 'archive', label: 'Archive' },
] as const

export type Selection = typeof views[number]['id'] | Filter

export function selectProjects(selection: Selection) {
  if (selection === 'all') return projects
  if (selection === 'featured') return projects.filter(p => p.featured)
  if (selection === 'archive') return projects.filter(p => p.retired || p.archived)
  return projects.filter(p => p.tools.includes(selection))
}

export const filters: { id: Filter; label: string }[] = [
  { id: 'js', label: 'JavaScript' },
  { id: 'next', label: 'Next.js' },
  { id: 'react', label: 'React' },
  { id: 'framer', label: 'Framer Motion' },
  { id: 'serverless', label: 'Serverless' },
  { id: 'jquery', label: 'jQuery' },
  { id: 'svelte', label: 'Svelte' },
]

export const facts = [
  { n: '15+', text: 'years on the web' },
  { n: '20', text: 'side projects' },
  { n: '7', text: 'engineering teams' },
  { n: '2', text: 'kids at home, Uno and Una' },
]

export type Job = {
  id: string
  company: string
  /** short name on the career rail */
  short: string
  /** tooltip on the career rail */
  span: string
  when: string
  role: string
  did: string[]
  tags: string
  now?: boolean
}

export const jobs: Job[] = [
  { id: 'job-reckon', company: 'Reckon', short: 'Reckon', span: 'Now', when: 'Now', role: 'Senior Front-end Engineer', now: true, did: ['I build payroll features and turn product requirements into development and testing tasks.', 'As release captain, I lead testing and manage blue-green deployments from staging to production.'], tags: 'React · Next.js · TypeScript · TanStack · Apollo · GraphQL' },
  { id: 'job-penbrothers', company: 'Pen Brothers', short: 'Pen Bros', span: '2021–2022', when: '2021 – 2022', role: 'Full Stack Developer', did: ['After years of building websites, I took my front-end experience into mobile development. I built an app for iOS and Android with React Native, Expo and TypeScript.', 'I also built the web interface that administrators used to manage the app.'], tags: 'React Native · Expo · TypeScript · GraphQL · Node.js · AWS Amplify' },
  { id: 'job-bssingapore', company: 'BS Singapore', short: 'BS Singapore', span: '2016–2021', when: '2016 – 2021', role: 'Senior Front-end Developer', did: ['Over five years at BS Singapore, I balanced new feature development with maintaining live websites.', 'I built responsive layouts with HTML and Sass and added interactive features with JavaScript and jQuery. When bugs surfaced in production, I tracked down the cause and fixed them.'], tags: 'PHP · JavaScript · jQuery · Sass · HTML · Git and SVN' },
  { id: 'job-oqs', company: 'Outsourced QA Services', short: 'OQS', span: '2015', when: '2015', role: 'Senior Front-end Developer', did: ['I added new features to existing websites with JavaScript and jQuery.', 'I also refined the responsive design, adjusting the CSS to change how content flowed as screens got narrower.'], tags: 'JavaScript · jQuery · CSS · Bash' },
  { id: 'job-stratpoint', company: 'Stratpoint Global Outsourcing', short: 'Stratpoint', span: '2012–2014', when: '2012 – 2014', role: 'Software Engineer', did: ['I built features for client websites, including projects for Globe and TV5. I worked with JavaScript, PHP and MySQL.', 'Alongside new development, I fixed bugs in existing features and adapted page layouts for both desktop and mobile screens.'], tags: 'JavaScript · PHP · MySQL · Linux' },
  { id: 'job-ilium', company: 'Ilium Philippines', short: 'Ilium', span: '2010–2012', when: '2010 – 2012', role: 'Technical Consultant', did: ['At Ilium, I moved beyond turning Photoshop designs into HTML. I started building interactive website features with JavaScript and jQuery.', 'I also wrote CSS to make page layouts adapt to different screen sizes.'], tags: 'JavaScript · jQuery · CSS' },
  { id: 'job-simplex', company: 'Simplex Internet', short: 'Simplex', span: '2010', when: '2010', role: 'Front-End Web Developer', did: ['I turned PSD designs into pixel-perfect HTML. This is where it started.'], tags: 'JavaScript · jQuery · CSS · HTML' },
]

export const clientWork = [
  {
    role: 'Creator & full-stack developer', name: 'B-Engine',
    text: 'I built a directory for people looking for Filipino and Asian food, shops and events in Belgium. Visitors can search by province or explore a map of nearby businesses.',
    tags: 'TanStack Start · PocketBase · Tailscale · VPS', href: 'https://b-engine.be/', link: 'Explore the directory',
    image: '/assets/work/b-engine.webp', alt: 'B-Engine search, province selector and local business categories',
  },
  {
    role: 'Lead mobile developer', name: 'GameOne PH',
    text: 'I led development of the iOS and Android shopping app. I chose the stack, built the features and set up the release pipeline for both app stores.',
    tags: 'React Native · Expo · Apollo · GitHub Actions', href: 'https://apps.apple.com/ph/app/game-one-ph/id6499197408', link: 'View on the App Store',
    image: '/assets/work/gameone.webp', alt: 'GameOne PH mobile storefront, coming releases and product filters',
  },
  { role: 'Software Engineer', name: 'Friends of Calile', text: 'I built the iOS and Android app and its web admin.', tags: 'React Native · Expo · React · Node.js · AWS Amplify', href: 'https://thecalilehotel.com/friends-of-calile/', link: 'thecalilehotel.com' },
  { role: 'Software Engineer', name: 'BabbleBuy', text: 'I built the mobile app and the web admin for both platforms.', tags: 'React Native · React · TypeScript · Firebase', href: 'https://babblebuy.com/', link: 'babblebuy.com' },
  { role: 'Lead Developer', name: 'TC Aluminium', text: 'I redesigned the responsive UI and built the ordering system.', tags: 'React · MobX · Node.js', href: 'https://tcaluminium.com/', link: 'tcaluminium.com' },
]

type Tool = { pip: string; label: string; note?: string }

export const toolGroups: { title: string; items: Tool[] }[] = [
  {
    title: 'Every day',
    items: [
      { pip: 't-next', label: 'Next.js', note: '8 projects' },
      { pip: 't-react', label: 'React', note: '6 projects' },
      { pip: 't-mac', label: 'Framer Motion', note: '6 projects' },
      { pip: 't-jquery', label: 'TanStack', note: 'at Reckon and in my own apps' },
      { pip: 't-js', label: 'JavaScript and TypeScript', note: 'since day one' },
      { pip: 't-pug', label: 'HTML and CSS', note: 'since PSD-to-HTML' },
      { pip: 't-svelte', label: 'Node.js' },
      { pip: 't-react', label: 'GraphQL' },
      { pip: 't-mac', label: 'REST API' },
      { pip: 't-jquery', label: 'PHP' },
    ],
  },
  {
    title: 'AI in my workflow',
    items: [
      { pip: 't-pug', label: 'Claude Code', note: 'my daily pair' },
      { pip: 't-next', label: 'Pi', note: 'coding agent' },
      { pip: 't-js', label: 'Superpowers skills' },
      { pip: 't-svelte', label: 'Herdr', note: 'where my agents run' },
      { pip: 't-mac', label: 'GitHub Copilot and ChatGPT' },
      { pip: 't-react', label: 'Agentic coding', note: 'plan, build, review' },
      { pip: 't-js', label: 'Prompt and context engineering' },
      { pip: 't-svelte', label: 'n8n', note: 'AI workflows and automation' },
      { pip: 't-jquery', label: 'LLM integration', note: 'AI features in apps' },
    ],
  },
  {
    title: 'YouTube channels',
    items: [
      { pip: 't-svelte', label: 'HyperFrames', note: 'KakakaPH' },
      { pip: 't-react', label: 'Remotion', note: 'Unti-Unti' },
      { pip: 't-mac', label: 'GSAP and Three.js', note: 'animation' },
      { pip: 't-jquery', label: 'Draw Things and ComfyUI', note: 'images' },
      { pip: 't-js', label: 'Kokoro TTS', note: 'voiceovers' },
      { pip: 't-next', label: 'whisper.cpp', note: 'caption timing' },
      { pip: 't-pug', label: 'FFmpeg', note: 'audio and video' },
      { pip: 't-react', label: 'Telegram bot', note: 'approvals' },
      { pip: 't-svelte', label: 'YouTube Data API', note: 'scheduled uploads' },
    ],
  },
  {
    title: 'Mobile and shipping',
    items: [
      { pip: 't-react', label: 'React Native', note: '8 years' },
      { pip: 't-next', label: 'Expo', note: '6 years' },
      { pip: 't-js', label: 'App Store and Play Store releases' },
      { pip: 't-mac', label: 'GitHub Actions', note: 'CI/CD' },
    ],
  },
  {
    title: 'Styling and tools',
    items: [
      { pip: 't-react', label: 'Sass and Tailwind CSS' },
      { pip: 't-mac', label: 'shadcn/ui and Chakra UI' },
      { pip: 't-svelte', label: 'Firebase and serverless', note: '3 projects' },
      { pip: 't-next', label: 'PocketBase' },
      { pip: 't-react', label: 'Supabase' },
      { pip: 't-js', label: 'Git' },
      { pip: 't-jquery', label: 'Git worktrees' },
      { pip: 't-react', label: 'Lazygit' },
      { pip: 't-mac', label: 'Bash' },
      { pip: 't-svelte', label: 'Linux', note: 'Ubuntu first' },
      { pip: 't-next', label: 'Tailscale' },
      { pip: 't-jquery', label: 'Docker' },
      { pip: 't-next', label: 'Visual Studio Code', note: 'Rarely using now' },
    ],
  },
]

// Natural Earth country IDs and [longitude, latitude] for the globe, not trip locations.
export type Destination = { id: string; name: string; flag: string; center: [number, number] }

export const travels: Destination[] = [
  { id: 'AUT', name: 'Austria', flag: '🇦🇹', center: [14.1, 47.6] },
  { id: 'BEL', name: 'Belgium', flag: '🇧🇪', center: [4.7, 50.7] },
  { id: 'CZE', name: 'Czech Republic', flag: '🇨🇿', center: [15.4, 49.9] },
  { id: 'FRA', name: 'France', flag: '🇫🇷', center: [2.5, 46.7] },
  { id: 'DEU', name: 'Germany', flag: '🇩🇪', center: [10, 51] },
  { id: 'HKG', name: 'Hong Kong', flag: '🇭🇰', center: [114.2, 22.4] },
  { id: 'HUN', name: 'Hungary', flag: '🇭🇺', center: [19.4, 47] },
  { id: 'IDN', name: 'Indonesia', flag: '🇮🇩', center: [114, -1.5] },
  { id: 'ITA', name: 'Italy', flag: '🇮🇹', center: [12.5, 43] },
  { id: 'JPN', name: 'Japan', flag: '🇯🇵', center: [138.4, 36.1] },
  { id: 'MAC', name: 'Macau', flag: '🇲🇴', center: [113.54, 22.222] },
  { id: 'MYS', name: 'Malaysia', flag: '🇲🇾', center: [102, 4.2] },
  { id: 'MDV', name: 'Maldives', flag: '🇲🇻', center: [73.505, 4.175] },
  { id: 'NLD', name: 'Netherlands', flag: '🇳🇱', center: [5.6, 52.2] },
  { id: 'PHL', name: 'Philippines', flag: '🇵🇭', center: [121.1, 15.5] },
  { id: 'SGP', name: 'Singapore', flag: '🇸🇬', center: [103.82, 1.36] },
  { id: 'SVK', name: 'Slovakia', flag: '🇸🇰', center: [19.5, 48.7] },
  { id: 'KOR', name: 'South Korea', flag: '🇰🇷', center: [128, 36.3] },
  { id: 'CHE', name: 'Switzerland', flag: '🇨🇭', center: [8.2, 46.8] },
  { id: 'TWN', name: 'Taiwan', flag: '🇹🇼', center: [120.9, 23.7] },
  { id: 'THA', name: 'Thailand', flag: '🇹🇭', center: [101, 15.5] },
  { id: 'USA', name: 'United States', flag: '🇺🇸', center: [-98.6, 39.5] },
  { id: 'VAT', name: 'Vatican City', flag: '🇻🇦', center: [12.4534, 41.9033] },
]

export const socials = {
  linkedin: 'https://www.linkedin.com/in/uymarkanthony/',
  github: 'https://github.com/markanthonyuy',
  x: 'https://x.com/markanthonyuy',
  instagram: 'https://instagram.com/macmac.uy',
}
