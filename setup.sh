#!/bin/bash
# One-time setup for The Everything Project: GitHub repo + Pages (phone app) + Mac app.
set -e
cd "$(dirname "$0")"
OWNER=urijahmiller2009-lab
REPO=everything
URL="https://$OWNER.github.io/$REPO/"

echo "1/3  Saving to git..."
[ -d .git ] || git init -q -b main
git add -A
git commit -qm "The Everything Project" || true

echo "2/3  Putting it online..."
if command -v gh >/dev/null && gh auth status >/dev/null 2>&1; then
  if ! gh repo view "$OWNER/$REPO" >/dev/null 2>&1; then
    gh repo create "$OWNER/$REPO" --public --source . --push
  else
    git remote get-url origin >/dev/null 2>&1 || git remote add origin "https://github.com/$OWNER/$REPO.git"
    git push -u origin main
  fi
  gh api -X POST "repos/$OWNER/$REPO/pages" -f "source[branch]=main" -f "source[path]=/docs" >/dev/null 2>&1 \
    || gh api -X PUT "repos/$OWNER/$REPO/pages" -f "source[branch]=main" -f "source[path]=/docs" >/dev/null 2>&1 || true
else
  echo "   GitHub CLI isn't signed in. Run:  gh auth login   then run this script again."
  exit 1
fi

echo "3/3  Building the Mac app..."
cd desktop
npm install --silent
EVERYTHING_URL="$URL" npm run package --silent
rm -rf /Applications/Everything.app
cp -R out/Everything-darwin-arm64/Everything.app /Applications/
open /Applications/Everything.app

echo ""
echo "Done. Phone link (live in about a minute): $URL"
