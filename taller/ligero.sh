#!/bin/bash
# Uso: bash ligero.sh entrada.mp4 ligero.mp4  -> misma resolución, menos de 3,7 MB (límite para subirlo desde Chrome)
set -e
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$1")
V=$(python3 -c "print(int(3.55*8e6/$D-100000))")
T=$(mktemp -d)
for p in 1 2; do O="$2"; X="-c:a aac -b:a 96k -movflags +faststart"; [ $p = 1 ] && O=/dev/null && X="-an -f null"
ffmpeg -y -loglevel error -i "$1" -c:v libx264 -preset slow -tune animation -b:v $V -maxrate $((V*4)) -bufsize $((V*8)) -pass $p -passlogfile $T/l -pix_fmt yuv420p $X "$O"; done
S=$(stat -c %s "$2"); echo "$S bytes"; [ $S -lt 3750000 ]
