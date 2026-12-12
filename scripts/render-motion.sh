#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
hf() {
  if [[ -n "${HYPERFRAMES_BIN:-}" ]]; then "$HYPERFRAMES_BIN" "$@"; else npx --yes hyperframes@0.8.34 "$@"; fi
}
scratch=$(mktemp -d)
trap 'rm -rf "$scratch"' EXIT
if [[ "$#" -eq 0 ]]; then set -- entwurf raumbogen schichten signatur; fi
for film in "$@"; do
  case "$film" in
    entwurf) still=5.9;;
    raumbogen) still=3.3;;
    schichten) still=4.4;;
    signatur) still=3.0;;
    *) echo "Unbekannte Komposition: $film" >&2; exit 1;;
  esac
  hf lint "motion/$film"
  movie="$PWD/site/public/film/$film.webm"
  hf render "motion/$film" --fps 24 --workers 2 --format png-sequence --output "$scratch/$film"
  python3 scripts/film-web-assets.py "$scratch/$film" "$movie" "$still"
done
