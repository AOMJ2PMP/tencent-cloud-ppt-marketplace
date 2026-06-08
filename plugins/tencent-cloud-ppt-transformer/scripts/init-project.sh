#!/usr/bin/env bash
set -euo pipefail

ROOT="${1:-$(pwd)/tencent-cloud-ppt-project}"
mkdir -p "$ROOT/input" "$ROOT/output" "$ROOT/previews" "$ROOT/state"

cat > "$ROOT/state/project.json" <<JSON
{
  "deckTitle": "Tencent Cloud Strategic Deck",
  "outputPptx": "$ROOT/output/tencent-cloud-strategic-deck.pptx",
  "slideCount": 0
}
JSON

printf 'Initialized Tencent Cloud PPT project at %s\n' "$ROOT"

