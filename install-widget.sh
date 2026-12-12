#!/bin/bash
# Copies the Everything Project widget into Übersicht's widgets folder and places it next to the Recomp widget.
set -e
cd "$(dirname "$0")"
DIR=$(defaults read tracesOf.Uebersicht widgetsPath 2>/dev/null || true)
[ -n "$DIR" ] || DIR="$HOME/Library/Application Support/Übersicht/widgets"
DIR="${DIR/#\~/$HOME}"
mkdir -p "$DIR"
rm -rf "$DIR/everything-project.widget"
cp -R ubersicht/everything-project.widget "$DIR/"
W="$DIR/everything-project.widget/index.jsx"

# Find the Recomp widget and copy its spot, shifted over by its width.
R=$(grep -rilE "recomp|today\.json" "$DIR" --include='*.jsx' --include='*.js' --include='*.coffee' 2>/dev/null | grep -v everything-project | head -1 || true)
if [ -n "$R" ]; then
  echo "Found Recomp widget: $R"
  px(){ grep -oE "(^|[^a-z-])$1 *: *['\"]?[0-9]+px" "$R" | head -1 | grep -oE "[0-9]+" | tail -1; }
  T=$(px top); B=$(px bottom); L=$(px left); RT=$(px right); WD=$(px width)
  WD=${WD:-320}
  V=""; H=""
  [ -n "$T" ] && V="top: \"${T}px\"" || V="bottom: \"${B:-24}px\""
  if [ -n "$L" ]; then H="left: \"$((L + WD + 16))px\""; elif [ -n "$RT" ]; then H="right: \"$((RT + WD + 16))px\""; else H="left: \"$((24 + WD + 16))px\""; fi
  perl -0pi -e "s/const POS = \{[^}]*\};/const POS = { $H, $V };/" "$W"
  echo "Placed at: $H, $V"
else
  echo "Couldn't find the Recomp widget, so it's in the bottom-left. Edit POS at the top of $W to move it."
fi
open -a "Übersicht" 2>/dev/null || true
osascript -e 'tell application id "tracesOf.Uebersicht" to refresh' 2>/dev/null || true
echo "Done."
