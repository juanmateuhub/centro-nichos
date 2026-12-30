#!/bin/bash
# Uso: bash montar.sh salida.mp4   (necesita t.json, escenas.js y mix.wav)
set -e
rm -f p0.mp4 p1.mp4; python3 render.py v 0 2 & python3 render.py v 1 2; wait
[ -f p0.mp4 ] && [ -f p1.mp4 ]
printf "file p0.mp4\nfile p1.mp4\n" > c.txt
ffmpeg -y -loglevel error -f concat -i c.txt -i mix.wav -map 0:v -map 1:a -c:v copy -af loudnorm=I=-14:TP=-1.2:LRA=9,aresample=44100 -c:a aac -b:a 192k -movflags +faststart -shortest "$1"
ffmpeg -y -loglevel error -ss 1 -i "$1" -frames:v 1 -vf scale=540:-1 -q:v 4 portada.jpg
ffmpeg -y -loglevel error -i "$1" -vf "fps=1,scale=200:-1,tile=12x6" -frames:v 1 repaso.jpg
ffprobe -v error -show_entries stream=codec_name,width,height,duration -show_entries format=size -of compact "$1"
bash ligero.sh "$1" ligero.mp4
