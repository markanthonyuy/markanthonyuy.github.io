<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## This project

- Before you change, build or deploy this site, read `README.md`. It explains the two branches: `v2` holds the source, and `master` holds the built site that GitHub Pages publishes.
- Make all code changes on `v2`, in this folder. Never edit the `master` folder by hand. Only `scripts/deploy.sh` writes to it.
- To publish a change, follow the "Deploy" steps in `README.md` in order. Ask the owner before you push `master`, because that push makes the change live on markanthonyuy.com.
