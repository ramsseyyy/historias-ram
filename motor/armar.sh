#!/bin/bash
# Une tomas + subtítulos + sonido + miniatura (0.5 s al final). Uso: bash armar.sh "Salida.mp4" "Miniatura.png" [carpeta_tomas] [sonido.wav] [subs.ass]
cd "$(dirname "$0")"; O="$1"; M="$2"; S="${3:-sc5}"; W="${4:-mixE.wav}"; A="${5:-subsE.ass}"
ffmpeg -v error -y -loop 1 -framerate 30 -t 0.5 -i "$M" -vf scale=1080:1920:out_range=tv:out_color_matrix=bt709,format=yuv420p -c:v libx264 -crf 15 -preset ultrafast -r 30 $S/zz.mp4
ls $S/[0-9]*.mp4 | grep -v tmp | sort -V | sed "s/.*/file '&'/" > lE.txt
ffmpeg -v error -y -f concat -safe 0 -i lE.txt -i $S/zz.mp4 -i "$W" -filter_complex "[0:v]ass=$A,setsar=1[a];[1:v]setsar=1[b];[a][b]concat=n=2:v=1[v];[2:a]loudnorm=I=-14:TP=-1.5,apad=pad_dur=0.5[s]" -map "[v]" -map "[s]" -c:v libx264 -b:v 4200k -maxrate 7000k -bufsize 9000k -preset veryfast -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 192k -ar 44100 -shortest -movflags +faststart "$O"
