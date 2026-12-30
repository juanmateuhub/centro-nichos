#!/bin/bash
# Uso: bash montar.sh salida.mp4   (necesita t.json, escenas.js y mix.wav). Tarda unos 2-3 minutos por minuto de vídeo.
set -e
python3 render.py v
ffmpeg -y -loglevel error -i p.mp4 -i mix.wav -map 0:v -map 1:a -c:v copy -af loudnorm=I=-14:TP=-1.2:LRA=9,aresample=44100 -c:a aac -b:a 192k -movflags +faststart -shortest "$1"
ffmpeg -y -loglevel error -ss 0.5 -i "$1" -frames:v 1 -vf scale=540:-1 -q:v 4 portada.jpg
ffmpeg -y -loglevel error -i "$1" -vf "fps=1,scale=200:-1,tile=12x8" -frames:v 1 repaso.jpg
bash ../ligero.sh "$1" ligero.mp4
