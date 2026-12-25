#!/bin/sh
# sh tools/music/encode.sh <pcm dir>: level + limit + mp3
D=$(cd "$(dirname "$0")/../.." && pwd); for f in "$1"/*.pcm; do n=$(basename "$f" .pcm); r=$(ffmpeg -f s16le -ar 44100 -ac 2 -i "$f" -af volumedetect -f null - 2>&1 | sed -n 's/.*mean_volume: \(.*\) dB/\1/p'); g=$(awk "BEGIN{print -16.5-($r)}"); ffmpeg -v error -y -f s16le -ar 44100 -ac 2 -i "$f" -af "volume=${g}dB,alimiter=limit=0.89:attack=3:release=60:level=false" -c:a libmp3lame -b:a 96k "$D/art/audio/m_$n.mp3"; done; du -ch "$D"/art/audio/m_*.mp3 | tail -1
