# Personal Website

[markanthonyuy.com](https://markanthonyuy.com/)

The site is a Next.js 16 app (App Router, React 19, TypeScript). Next.js exports it as static files. GitHub Pages serves those files.

## How the repository works

One repository has two branches with different jobs. Do not mix them.

| Branch | What it holds | Local folder | Edit it? |
|---|---|---|---|
| `v2` | The source code (this README) | `markanthonyuy.github.io-v2` | Yes. Make all changes here. |
| `master` | The built site only. GitHub Pages publishes it. | `markanthonyuy.github.io` | No. Only `scripts/deploy.sh` writes to it. |

- GitHub Pages publishes the root of `master` to markanthonyuy.com. A push to `v2` does not change the live site.
- The two folders are git worktrees of one repository. They sit next to each other in the same parent folder. Run `git worktree list` to see them.
- The `CNAME` file comes from `public/CNAME`. It keeps the custom domain. Do not delete it.

## Develop

1. Run `npm install`.
2. Run `npm run dev`.
3. Open http://localhost:3000.

Page text (projects, jobs, client work, tools) lives in `app/data.ts`. Styles live in `app/globals.css`.

## Deploy

Use this procedure to publish a change to markanthonyuy.com. Run every command from the `v2` folder unless the step says otherwise.

### Steps

1. **MUST** commit your source changes on `v2`.
2. **MUST** run `npm run lint`. If it fails, fix the errors before you continue.
3. **MUST** run `npm run build`. Next.js writes the static site to `out/`.
4. **SHOULD** run `npm start` and open http://localhost:8080. This shows the exact files that will go live.
5. **MUST** confirm that the `master` folder is on branch `master` and has no uncommitted changes: `git -C ../markanthonyuy.github.io status`.
6. **MUST** run `sh scripts/deploy.sh ../markanthonyuy.github.io`. The script copies `out/` into the `master` folder. It deletes old build files there and writes `.nojekyll`.
7. **MUST** commit in the `master` folder: `git -C ../markanthonyuy.github.io add -A`, then `git -C ../markanthonyuy.github.io commit -m "Deploy: <what changed>"`.
8. **MUST** push both branches: `git push origin v2` and `git -C ../markanthonyuy.github.io push origin master`. The push to `master` makes the change live.
9. **SHOULD** watch the build: `gh api repos/markanthonyuy/markanthonyuy.github.io/pages/builds/latest --jq '.status'`. Wait until it prints `built`. This takes about one minute.

`npm run deploy` runs steps 3 and 6 together.

### Success Criteria

- [ ] `master` and `v2` are pushed, and `git status` is clean in both folders.
- [ ] The Pages build for the new `master` commit shows `built`.
- [ ] https://markanthonyuy.com shows the change after a reload.

## Rules

- **MUST NOT** edit, add or delete files in the `master` folder by hand. The next deploy deletes anything that is not in `out/`, except `.git`, `old/` and `README.md`.
- **MUST NOT** delete `public/sw.js`. It removes the service worker that the old Next 10 site installed. Without it, past visitors can keep seeing the old site.
- **MUST NOT** delete `.nojekyll` from `master`. Without it, GitHub Pages hides the `_next/` folder and the site breaks. Next.js does not export dotfiles, so `scripts/deploy.sh` writes this file on each deploy.
- **MUST NOT** add server features (API routes, server actions, middleware, `cookies()`, dynamic routes without `generateStaticParams`). GitHub Pages serves static files only. With `output: 'export'` in `next.config.ts`, these features fail the build or do not work on the live site.
- **MUST** put new images, sounds and other files in `public/`. Refer to them with a leading slash, for example `/assets/me.jpg`.
- The `old/` folder on `master` is an older version of the site. The deploy script keeps it. Do not remove it unless the owner asks.
