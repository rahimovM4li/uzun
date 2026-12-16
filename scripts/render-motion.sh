#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
hf() {
  if [[ -n "${HYPERFRAMES_BIN:-}" ]]; then "$HYPERFRAMES_BIN" "$@"; else npx --yes hyperframes@0.8.34 "$@"; fi
}
scratch=$(mktemp -d)
trap 'rm -rf "$scratch"' EXIT
if [[ "$#" -eq 0 ]]; then set -- entwurf spachteln schichten signatur werkstatt; fi
for film in "$@"; do
  case "$film" in
    entwurf) still=12.8;;
    spachteln) still=3.54;;
    raumbogen) still=2.52;;
    schichten) still=4.25;;
    signatur) still=3.0;;
    werkstatt) still=0;;
    *) echo "Unbekannte Komposition: $film" >&2; exit 1;;
  esac
  hf lint "motion/$film"
  output=$film
  if [[ "$film" == entwurf ]]; then output=raumteilung; fi
  movie="$PWD/site/public/film/$output.webm"
  hf render "motion/$film" --fps 30 --workers 4 --format png-sequence --output "$scratch/$film"
  if [[ "$film" == werkstatt ]]; then
    names=(anfrage abstimmung umsetzung fertigstellung)
    times=(5.55 4.08 3.83 10.25)
    for i in 0 1 2 3; do
      python3 scripts/film-web-assets.py "$scratch/$film" "$PWD/site/public/film/${names[$i]}.webm" "${times[$i]}" "$i"
    done
  else
    python3 scripts/film-web-assets.py "$scratch/$film" "$movie" "$still"
  fi
done
