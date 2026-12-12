#!/bin/bash
# Rebuild the Mac app and install it as "Everything Project".
set -e
cd "$(dirname "$0")/desktop"
npm install --silent
npm run package --silent
osascript -e 'quit app "Everything"' 2>/dev/null || true
osascript -e 'quit app "Everything Project"' 2>/dev/null || true
rm -rf "/Applications/Everything.app" "/Applications/Everything Project.app"
cp -R "out/Everything Project-darwin-arm64/Everything Project.app" /Applications/
open "/Applications/Everything Project.app"
echo "Done. Everything Project is in Applications."
