#!/bin/sh
# Copy the static build in /out into a checkout of the master branch (GitHub Pages serves master).
# Usage: sh scripts/deploy.sh [path to master checkout]   (default: ../markanthonyuy.github.io)
# It deletes stale build files there, but keeps .git, old/ and README.md, and writes .nojekyll. Review, commit and push by hand.
set -e
target=${1:-../markanthonyuy.github.io}
[ -d out ] || { echo "No out/ folder. Run npm run build first." >&2; exit 1; }
[ "$(git -C "$target" branch --show-current)" = master ] || { echo "$target is not on master." >&2; exit 1; }
rsync -a --delete --exclude .git --exclude old --exclude README.md out/ "$target"/
# GitHub Pages must not run Jekyll, or it hides the _next/ folder. Next.js does not export dotfiles.
touch "$target/.nojekyll"
echo "Copied out/ to $target. Check it with: git -C $target status"
