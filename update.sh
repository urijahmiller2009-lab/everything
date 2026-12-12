#!/bin/bash
# Push changes to the live Everything app (phone + Mac both load it).
cd "$(dirname "$0")" && git add -A && git commit -qm "Update" && git push -q && echo "Updated. Live in about a minute."
