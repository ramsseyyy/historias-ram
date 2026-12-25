#!/bin/bash
# Acelera una voz para comedia sin recortar nada: cada tiempo por palabra queda en tiempo/velocidad.
# Uso: bash rapido.sh ENTRADA.mp3 SALIDA.mp3 [velocidad=1.22] [tono=1.05]
set -e
ffmpeg -v error -y -i "$1" -af "rubberband=tempo=${3:-1.22}:pitch=${4:-1.05}" -ar 44100 -b:a 192k "$2"
