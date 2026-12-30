#!/bin/bash
# Instala lo necesario y descarga las voces (unos 700 MB). Ejecutar una vez, dentro de la carpeta de trabajo.
set -e
pip install --break-system-packages -q sherpa-onnx soundfile scipy numpy playwright 2>/dev/null || true
mkdir -p ~/modelos; cd ~/modelos; B=https://github.com/k2-fsa/sherpa-onnx/releases/download
for x in tts-models/sherpa-onnx-supertonic-3-tts-int8-2026-05-11 asr-models/sherpa-onnx-nemo-parakeet-tdt-0.6b-v3-int8; do n=$(basename $x); [ -d $n ] || { curl -sSLf -o $n.tar.bz2 $B/$x.tar.bz2 && tar xjf $n.tar.bz2 && rm $n.tar.bz2; }; done
cd - >/dev/null; cp "$(fc-list | grep -m1 'montserrat/Montserrat\[wght\]' | cut -d: -f1)" m.ttf; echo listo
