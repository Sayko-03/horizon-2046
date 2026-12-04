#!/usr/bin/env sh
set -eu

if [ "$#" -ne 1 ]; then
  printf '%s\n' "Usage: $0 <original-introduction.mp4>" >&2
  exit 2
fi

root=$(CDPATH='' cd -- "$(dirname -- "$0")/.." && pwd)
output="$root/src/assets/memento-intro.mp4"

ffmpeg -nostdin -n -i "$1" -map 0:v:0 -map 0:a:0 \
  -vf 'scale=w=-2:h=min(720\,ih)' -c:v libx264 -preset slow -crf 22 \
  -maxrate 1750k -bufsize 3500k -pix_fmt yuv420p \
  -c:a aac -b:a 128k -movflags +faststart "$output"

wc -c "$1" "$output"
