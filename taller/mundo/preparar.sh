#!/bin/bash
# Ejecutar dentro de una carpeta de trabajo que contenga una copia de mundo/ (después del preparar.sh general)
set -e
[ -d node_modules/three ] || { npm init -y >/dev/null; npm i three@0.170 esbuild --silent; }
echo listo
