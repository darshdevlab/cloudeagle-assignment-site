#!/usr/bin/env bash
# Compress walkthroughs (PII-redacted) to MP4 + WebM and write posters.
# Posters are extracted from the final boxed published videos at a
# chosen timestamp (trimmed timeline). Stills are not used: they lack
# the always-on address/status boxes and can miss chip coverage.
# Each product video is trimmed to the first real walkthrough scene (leftover
# prior-product UI at the start is dropped). Persistent chrome risk zones
# (address bar, status-bar URL) are covered for the whole duration with
# opaque boxes. Sidebar / bottom account chips are on for the in-app
# shell only, because always-on boxes hide product wordmarks on
# docs, status, and signup pages the teardown needs. Org/workspace
# fields and members tables stay windowed for the same reason.
# Times below are seconds on the TRIMMED timeline. Videos are 1280x800.
set -euo pipefail
SRC=/workspace/cloudeagle/recordings
RAW=/workspace/cloudeagle/recordings-redacted
RED=/workspace/cloudeagle/screens-redacted
OUT="$(dirname "$0")/../public/media/video"
mkdir -p "$OUT" "$RAW"

# trim_start is seconds to drop from the unredacted source. 0 means no trim.
# Remaining specs: x|y|w|h or x|y|w|h|enable
redact() {
  local slug="$1" trim_start="$2"; shift 2
  local infile="$SRC/${slug}_walkthrough.mp4"
  local outfile="$RAW/${slug}.mp4"
  local filters=""
  if awk "BEGIN { exit !($trim_start > 0) }"; then
    filters="trim=start=${trim_start},setpts=PTS-STARTPTS"
  fi
  local spec f
  for spec in "$@"; do
    IFS='|' read -r x y w h en <<<"$spec"
    f="drawbox=x=${x}:y=${y}:w=${w}:h=${h}:color=0x3c3c3c@1:t=fill"
    if [[ -n "${en}" ]]; then f="${f}:enable='${en}'"; fi
    if [[ -n "$filters" ]]; then filters="${filters},${f}"; else filters="$f"; fi
  done
  echo "REDACT $slug trim=${trim_start}s"
  ffmpeg -y -loglevel error -i "$infile" -vf "${filters}" -c:v libx264 -preset fast -crf 22 -an -movflags +faststart "$outfile"
}

# Shared Chrome chrome (1280x800): omnibox and status-bar URL tooltip.
ADDR="70|24|1140|40"
STATUS="0|736|1280|32"
# Google consent / account chooser card
CARD="300|150|700|420"

# Airbyte: leftover Nango UI until 15.9s; first real scene is status.airbyte.com.
# Always-on: address, status URL. Org / workspace-email / bottom account chips
# start after the Google chooser so the status page stays readable.
# Google chooser and org/workspace main-content fields stay windowed.
redact airbyte 15.9 \
  "$ADDR" \
  "$STATUS" \
  "8|72|220|56|gte(t,109.1)" \
  "8|255|230|55|gte(t,109.1)" \
  "8|670|240|80|gte(t,109.1)" \
  "${CARD}|between(t,74.1,109.1)" \
  "300|100|700|55|between(t,148.1,164.1)" \
  "300|200|700|70|between(t,148.1,164.1)"

# Ampersand: leftover Fivetran UI until 13.9s; first real scene is Ampersand sign-up.
# Always-on: address (covers project UUIDs), status URL.
# Project-name sidebar chip is on in the app shell only (off during later docs).
# Create-project fields, project/org settings fields, and the users table stay windowed.
redact ampersand 13.9 \
  "$ADDR" \
  "$STATUS" \
  "8|68|240|40|between(t,61,318)" \
  "${CARD}|between(t,36.1,61.1)" \
  "700|370|300|60|between(t,68.1,82.1)" \
  "700|360|320|55|between(t,84.1,100.1)" \
  "700|450|320|55|between(t,92.1,100.1)" \
  "370|95|220|150|between(t,100.1,114.1)" \
  "180|150|900|230|between(t,241,259)" \
  "230|255|850|100|between(t,285,308)" \
  "180|145|900|95|between(t,308,318)"

# dltHub: leftover Airbyte UI until 12.9s; first real scene is dltHub docs (Installation).
# Always-on: address (covers workspace UUID), status URL.
# Workspace chip starts after the Google chooser so the docs wordmark stays visible.
# Google chooser, workspace-switcher menu, workspace name/id, members tables,
# org-name field and later settings fields stay windowed.
redact dlthub 12.9 \
  "$ADDR" \
  "$STATUS" \
  "8|72|210|70|gte(t,98.0)" \
  "${CARD}|between(t,67.1,98.2)" \
  "6|140|320|230|between(t,115.2,120.4)" \
  "320|225|380|50|between(t,122.8,131.0)" \
  "740|250|480|110|between(t,122.8,131.0)" \
  "280|185|960|90|between(t,154.8,163.5)+between(t,192.1,201.1)" \
  "310|185|500|70|between(t,200.1,213.1)" \
  "680|165|200|45|between(t,217.1,235.1)" \
  "510|260|220|45|between(t,235.1,255.1)"

# Fivetran: leftover Workato docs until 15.7s; first real scene is fivetran.com/signup.
# Always-on: address (covers groupId slugs), status URL.
# Account-name and bottom profile chips start after sign-up / Google chooser.
# Account ID / account name fields and the users table stay windowed.
redact fivetran 15.7 \
  "$ADDR" \
  "$STATUS" \
  "8|70|200|50|gte(t,23.5)" \
  "8|690|200|60|gte(t,23.5)" \
  "${CARD}|between(t,6.3,23.8)" \
  "600|170|250|50|between(t,35.3,45.3)" \
  "350|175|570|170|between(t,106,114.2)" \
  "160|290|900|110|between(t,114,122.5)"

# Nango: leftover Ampersand docs until 14.5s; first real scene is app.nango.dev/signup.
# Always-on: address (covers env slug), status URL.
# Env chip and bottom account chip are on in the app shell, paused on the mid-video docs visit.
# Greeting, webhook URL (env UUID), env id/name, account menu, team name and members stay windowed.
redact nango 14.5 \
  "$ADDR" \
  "$STATUS" \
  "8|68|210|44|between(t,45.5,168)+gte(t,180)" \
  "8|670|240|80|between(t,45.5,168)+gte(t,180)" \
  "${CARD}|between(t,20.5,47.0)" \
  "300|360|650|70|between(t,183,194)" \
  "220|95|380|70|between(t,208.8,216.8)" \
  "680|165|450|160|between(t,226.8,249.5)" \
  "8|520|250|160|between(t,273,299)" \
  "250|280|900|220|between(t,276,299)"

# Workato: already starts on the Workato onboarding walkthrough (no leftover opener).
# Always-on: address, status URL.
# Workspace pill and top-right avatar are on during the app shell, off on later docs.
# Workspace name / logo fields on the settings page stay windowed.
redact workato 0 \
  "$ADDR" \
  "$STATUS" \
  "8|62|240|40|lt(t,135)" \
  "1230|60|48|42|lt(t,135)" \
  "680|350|140|140|between(t,118,134.5)" \
  "320|370|400|200|between(t,118,134.5)"

poster() {
  # Frame-accurate extract from the published boxed 1280x800 video.
  # $2 is seconds on the trimmed (published) timeline. Seek after -i.
  local slug="$1" t="$2"
  local src="$OUT/${slug}.mp4"
  if [[ ! -f "$src" ]]; then src="$RAW/${slug}.mp4"; fi
  local tmp
  tmp="$(mktemp --suffix=.jpg)"
  ffmpeg -y -loglevel error -i "$src" -ss "$t" -frames:v 1 -q:v 2 "$tmp"
  python3 - "$tmp" "$OUT/${slug}.poster.jpg" << 'PY'
import sys
from PIL import Image
src, dest = sys.argv[1], sys.argv[2]
im = Image.open(src).convert("RGB")
if im.size != (1280, 800):
    raise SystemExit(f"unexpected poster size {im.size} from {src}")
im.save(dest, quality=90, optimize=True)
print("poster", dest)
PY
  rm -f "$tmp"
}

encode() {
  local slug="$1"
  echo "ENCODE $slug"
  ffmpeg -y -loglevel error -i "$RAW/${slug}.mp4" -vf "scale=1280:-2" -c:v libx264 -preset slow -crf 30 -an -movflags +faststart "$OUT/${slug}.mp4"
  ffmpeg -y -loglevel error -i "$RAW/${slug}.mp4" -vf "scale=1280:-2" -c:v libvpx-vp9 -b:v 0 -crf 42 -row-mt 1 -deadline good -cpu-used 4 -an "$OUT/${slug}.webm"
}

# Encode first so posters come from the published boxed files.
for slug in airbyte ampersand dlthub fivetran nango workato; do
  encode "$slug"
done

# Safe frames: chips on when in-app; never a chooser, members table, or
# unboxed account field. Times are seconds on the trimmed timeline.
poster airbyte 8
poster ampersand 280
poster dlthub 105
poster fivetran 90
poster nango 120
poster workato 25

ls -la "$OUT"
