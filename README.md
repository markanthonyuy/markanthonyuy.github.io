# Personal Website

[markanthonyuy.com](https://markanthonyuy.com/)

Source for the site, built with Next.js 16 (App Router, React 19, TypeScript) as a static export.
GitHub Pages serves the built files from the `master` branch.

## Develop

1. Run `npm install`.
2. Run `npm run dev` and open http://localhost:3000.

Page content (projects, jobs, tools) lives in `app/data.ts`.

## Deploy

1. Run `npm run build`. Next.js writes the static site to `/out`.
2. Check it: run `npm start` and open http://localhost:8080.
3. Run `sh scripts/deploy.sh ../markanthonyuy.github.io`. The path is a checkout of the `master` branch.
4. In that checkout, commit and push to `master`.

`npm run deploy` runs steps 1 and 3 together.

`public/sw.js` removes the service worker that the old Next 10 site installed. Keep it.
