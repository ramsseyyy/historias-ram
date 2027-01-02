# Historias de Ram: guía para hacer cada video

Canal de VARIEDAD: videos verticales de historias animadas en español de México (terror, comedia, tristeza, misterio y otros géneros), con muñecos de bloques hechos en 3D por código (three.js). Las historias son siempre originales: no copiar historias, personajes ni voces de otras personas.

## Estilo fijo
- Protagonista: Ram (`motor/src/ram.js`): morenito, ojos negros, mechón rojo, capucha amarilla con olas de mar y "RAM" chico. No cambiar su diseño.
- 1080x1920, 30 fps, unos 2 minutos (1:50 a 2:10). Ramssey lo pidió el 2026-12-24.
- Cumplir la receta de abajo en TODOS los videos. Cerrar con una pregunta grande y "PARTE N EN MI PERFIL" si continúa.
- Subtítulos Poppins palabra por palabra, con color y brillo. Cada personaje que habla tiene su color. Nunca deben tapar bocas ni textos importantes.
- Miniatura: nombre de la historia, "PARTE N" en amarillo y una pregunta. Va como último medio segundo del video.
- Sin groserías, sangre ni suicidio. Variar mucho escenarios, estructura y sustos entre historias.

## Receta de cada video (pedida por Ramssey el 2026-12-24)
1. Gancho viral en los primeros 2 segundos: una frase corta e imposible de ignorar, dicha desde el cuadro 1 y con la imagen más fuerte ya en movimiento. Sin saludo, sin título y sin silencio antes.
2. Varios personajes que hablan: 3 o más, cada uno con su voz y su color de subtítulo.
3. Preguntas que se contestan durante el video: la pregunta 1 se abre antes del segundo 15 y se contesta hacia la mitad; esa respuesta abre la pregunta 2, que se contesta casi al final.
4. Giro de trama después del 70 %, con al menos dos pistas puestas antes para que quien repita el video las descubra.
5. Gancho para el siguiente: el último segundo hablado abre una pregunta nueva. Si hay parte siguiente, "PARTE N MAÑANA"; si no, una frase de lo que viene mañana (solo si ese video ya está decidido en el banco).
6. Música de fondo original todo el video, según el género, con un silencio corto justo antes del giro.
7. Algo nuevo en pantalla (toma, ángulo, personaje o efecto): cada 2 a 4 segundos en terror; cada 1.5 a 2.5 en comedia.
Es una lista de revisión, no una plantilla: cambiar escenarios, forma de contar, ritmo, tipo de susto y manera de empezar. YouTube puede quitar la monetización a canales con videos repetitivos o hechos con el mismo molde.

## Storytelling obligatorio (pedido por Ramssey el 2026-12-26)
Antes de escribir o pulir CUALQUIER guion, también los que ya están completos en el banco, leer `STORYTELLING.md`, llenar su mapa y pasar su revisión de 5 preguntas antes de generar la voz. Resumen: hechos + engaños en la entrada y el cuerpo + algo en juego antes del segundo 15 + olas de tensión con preguntas que se abren y se cierran + sello propio del canal. Se suma a la receta de arriba, no la reemplaza.

## Banco de historias
- `historias/banco/README.md` tiene el orden, las tramas y los guiones. Hacer la siguiente que no tenga [HECHA fecha] y marcarla al terminar.
- Los guiones se pueden pulir para que quepan en 2 minutos, sin quitar gancho, preguntas, giro ni cierre.
- Leyendas mexicanas (La Llorona, el jinete sin cabeza, fantasmas de carretera, la Mulata de Córdoba): usar la leyenda popular con trama propia. No traducir, resumir ni calcar videos de otros creadores.
- Referencias que le gustan a Ramssey (solo por formato: 2:35 a 2:55, muñecos de bloques, premisa absurda o leyenda contada desde el segundo 0): Goopie, DreadLore, ZaneTV.

## Géneros
- El canal NO es solo de terror. Ramssey pidió más terror mexicano y comedia rápida: seguir el orden del banco, sin poner dos historias distintas del mismo género seguidas cuando se pueda.
- Ajustar a cada género la luz, la música, los colores de subtítulos y la actuación del narrador. Terror: oscuro y tenso. Comedia: colores vivos, ritmo rápido y remate. Tristeza: luz cálida, música suave y un final que conmueva. Misterio: intriga y pistas.
- Los hashtags y la descripción van según el género; no poner #terror en las que no lo son.

## Voces (ElevenLabs, modelo eleven_v4, una sola toma)
- Narrador: "Narrador Misterio Historias" `EPJrBC5z0grkRl2umx2Y`
- Mamás: Laura D `0TMU0XAYky7JI2rdHId5`
- TERROR, usar siempre varias voces. Reparto:
  - Tío Chuy, operador: ElAlejo72 `kvHjTqmtN4yjkKCpdjR6`
  - Voz del radio (El Güero): Daniel MX `7S8nM4xjhEKF1aHYkfOi`, efecto `radio`
  - El Señor del chaleco: Murdock `OLmSqlYzB06EIKJRy5b0`
  - Abuela Chela: Azu `D3ws14YxTqcjPaXEOehR`
  - Lupe, niña: Fatima `Gv4qRuow0ThL6P26RNii`
  - La Llorona: Blue `xYrwTY3IRh6VBodoZUNN`, efecto `rio`
  - Don Nacho, velador: Chente `UY4vHsWx1WaQ37YTyFW6`
  - La Cabeza del jinete: Rogelio `gAbH1UmAjr4woIHKYwgX`
  - El Cobrador de la caseta: Dylan Arony `1liNZqzlKTDkmMmX49Je`
  - La Mulata: Angelica `twZzvyYIl5ntDHC1Vatv`
- COMEDIA, voz tipo Roblox y rápida:
  - Narrador: "Narrador Robot Historias" `xrvKDm3AVMCr1bsJbE1Q`, acelerado con `bash motor/rapido.sh ENTRADA.mp3 SALIDA.mp3` (velocidad 1.22). Los tiempos por palabra se dividen entre 1.22. A ese ritmo caben unas 420 palabras en 2 minutos; en terror, unas 320.
  - Esposa Mila: Betty `iV6xDQ4wcM3ZcXDx30GB` | Bebé Ramoncito: Lulu `CPv3Zr3CQCqE4ZzuCgBP` | Panadera, doctora o maestra: Yolanda `T2hVhY4eduzTokIkSWvV` | Rey Tóper: Teodoro `qiGfuDGw5IfZ7sLZHB6k` | Director y alcalde: Fausto `SbMj2UFx6WJvILenwe1D` | Toño: ChepeTuber `Z3Yo0ZDlF39g2TT3XYHx` | Abuela de comedia: Lupita `7oWaNuEsJgbzQDsg87PN`
  - Los personajes también se aceleran un poco. Casi sin pausas entre frases; dejar respirar solo el remate.
- fish.audio: Ramssey quiere usar sus voces de Roblox en la comedia, pero no está conectado y su plan gratis no permite uso comercial. No usarlo hasta que él confirme el plan de pago y la voz.
- Estas voces se eligieron por su descripción. Si Ramssey pide cambiar alguna, actualizar aquí.
- La animación NO se hace con ElevenLabs; solo la voz.
- Generar el narrador con TODO el guion (incluidas las frases de los personajes entre comillas) y aparte los personajes con [long pause] entre frases.
- Descargar directo: `creative_get_flow_run_status` con los session_ids da `download_url`; bajar con curl (elevenlabsusercontent.com está permitido). Los tiempos por palabra vienen GRATIS en esa misma respuesta (`media[].words`); usar `creative_transcribe_audio` (unos 165 créditos) solo si faltan. A veces `words` no viene en tomas largas; entonces sí transcribir. Quitar de `n.json` las etiquetas entre corchetes. OJO: la palabra que sigue a una etiqueta suele traer un inicio tardío (hasta 0.3 s) y el corte se come su primera sílaba; empezar cada corte en el silencio real anterior (2026-12-26). Transcribir la mezcla final para revisarla marca unos 540 créditos (el 2026-12-24 la cuenta solo bajó unos 190; el 2026-12-28 marcó 707). Transcribir una toma recién generada en el mismo flujo, conectando su nodo, marca 0. Para revisar la mezcla final sin gastar créditos: `motor/transcribir.py` (sherpa-onnx con el modelo whisper-small de sus releases de GitHub, en `motor/m/`; tramos de menos de 30 s).
- Unir con `motor/unir.py CARPETA` y un `plan.json` (ejemplo en `historias/mama-esta-abajo/parte-2-plan.json`). Genera `audio/voz.mp3` y `audio/palabras.json`.
- Gasto normal por video: unos 800 créditos en videos de 1:25; con 2 minutos y varias voces, calcular entre 1,300 y 2,000. Antes de generar, revisar el saldo con `account_get_usage`; si quedan menos de 2,000, no generar y avisar.

## Pasos (en `motor/`)
1. `npm install three@0.160 esbuild`. Instalar playwright para Python si falta.
2. Voces y `unir.py` (arriba).
3. Copiar el último `src/mainN.js` (hoy `main9.js`, con `index9.html`, `shot10.py` y `pr10.sh`; el sonido es `audioJ.py`, que ya usa la música dreamcore, los subtítulos `subsJ.py` y la miniatura `capW.py`) a uno nuevo y escribir ahí las tomas: lista SHOTS con el segundo de inicio y la función; termina con 'final' y 'mini'. La Parte 8 de "Mamá está abajo" (`mama8.js`, `plan8.py`, `audioM8.py`, `subsM8.py`, `capM8.py`, `indexM8.html`, `shotM8.py`, `prM8.sh`) agrega el comedor con mesa larga, el chat de grupo `celG` y tablas que brincan. Para seguir esa historia, copiar `mama8.js`; la 7, `mama7.js` (trae chat de celular `fono`, tres paneles `TRI` y sombras `tres`), `audioM7.py`, `subsM7.py`, `capM7.py`, `indexM7.html`, `shotM7.py` y `prM7.sh`. Escenarios en `src/casa.js` (recámara con clóset, pasillo y escalera, cocina, casa por fuera, sala con puerta); agregar los que pida la historia. Crear también su `indexN.html`, `shotN.py` y `prN.sh`.
   Para La Llorona y otras de pueblo o canal, copiar `llorona1.js` + `pueblo.js` (canal con reflejo, cuarto, cocina de abuela, pasillo con retratos y puerta), `planL1.py`, `audioL1.py`, `subsL1.py`, `capL1.py`, `indexL1.html`, `shotL1.py` y `prL1.sh`. La Parte 2 (`llorona2.js`, `planL2.py`, `audioL2.py`, `subsL2.py`, `capL2.py`, `indexL2.html`, `shotL2.py`, `prL2.sh`) agrega mujer de agua, puerta que se abre, pantalla partida, cerradura y rebobinado. Las hojas de prueba de 60 tomas salen en segundos y el render completo tarda unos 15 minutos.
4. `bash pr6.sh /tmp/prueba all` saca una imagen por toma: MIRARLAS todas y corregir antes del render. Fallas comunes: cabeza tapando la cara de otro, tomas muy oscuras, manos o brazos atravesados.
5. `python3 render5.py 0 index5.html sc6` y `python3 render5.py 1 index5.html sc6` a la vez, en segundo plano (unos 20 minutos); esperar en primer plano.
6. Sonido (`audioF.py`), subtítulos (`subsF.py`), miniatura (`capS.py`): copiar y ajustar tiempos.
7. `bash armar.sh SALIDA.mp4 MINIATURA.png sc6 mixF.wav subsF.ass`
8. Revisar unos 30 fotogramas del video final. Los subtítulos no deben tapar bocas, el celular ni la miniatura.

## Música de las historias de terror (aprobada por Ramssey el 2026-12-25)
Estilo dreamcore original: melodía lenta, apagada y temblorosa de fondo, silencio y golpes graves en el giro. Usarla en TODAS las de terror, pero con una variante distinta en cada video. No usarla en comedia; en misterio o tristeza, solo si queda.
1. `python3 musica_terror.py musica.wav --semilla HISTORIA-PARTE --dur D --silencio S --golpe G --fin-golpes F [--calma A,B] [--remate R]`. La semilla cambia tono, velocidad, acordes, melodía y golpes: usar una nueva por video y anotarla en `historias/publicados.md`. No repetir una ya usada ni reutilizar la pista de la Parte 3 de "Mamá está abajo".
2. Tiempos según las palabras de la voz: `golpe` = segundo exacto del giro o susto mayor; `silencio` = 1 a 2 s antes; `fin-golpes` = unos 8 a 14 s después; `calma` = un abrazo o alivio, si lo hay; `remate` = pregunta final.
3. En el script de sonido (copia de `audioG.py`) quitar el colchón y la melodía (`mus`) y cargar musica.wav en su lugar. Nivel: `mus*=.36*rms(voz)/rms(tramo de mus sin golpes)`; `duck=1-.3*np.clip(env/.05,0,1)`; efectos a `.22` en vez de `.30`. No volver a normalizar `mus` después.
4. La voz debe entenderse siempre: si en los golpes queda a menos de 2 dB sobre lo demás, bajar efectos primero y golpes después.
5. Variar también dónde caen el silencio y los golpes; no ponerlos siempre en el mismo segundo.

## Música de los videos "En esta ciudad todos..." (pedida por Ramssey el 2026-12-25)
Para toda historia con esa premisa (también "En este pueblo todos..."): indie soñadora original, SIN voz ni coros, con arpegio ondulante, bajo y batería suave. No usarla en terror ni en las demás comedias.
1. `python3 musica_ciudad.py musica.wav --semilla ciudad-N --dur D [--entrada E] [--pausa P,Q] [--final F]`. Semilla nueva en cada video, anotada en `historias/publicados.md`. `pausa` = silencio de 1 a 1.5 s justo antes del giro; la música regresa completa en el segundo Q. `entrada` = cuando se plantea el problema; en comedia rápida, 3 a 6 s.
2. Mezcla: quitar el colchón y la melodía del script de sonido y usar esta pista en su lugar, a `.30*rms(voz)`, con `duck` como en terror. La voz siempre se entiende.
3. Es una composición propia: no usar, recortar, versionar ni calcar la melodía de ninguna canción comercial que sirva de referencia.

## Música de comedia (2026-12-27)
`python3 musica_comedia.py musica.wav --semilla X --dur D [--pausa P,Q;P,Q] [--marcha A,B] [--amor A,B] [--raro A]`: pizzicato, tuba y marimba originales. Semilla nueva en cada video, anotada en `publicados.md`. Las pausas van antes del giro y de los remates; `raro` deja solo una caja de música desde ese segundo, para un cierre misterioso. Mezcla a `.27*rms(voz)` y efectos a `.26` (ejemplo: `audioK.py`).
Para comedia, copiar `main10.js` + `bolsa.js`, `index10.html`, `shot11.py`, `pr11.sh`, `audioK.py`, `subsK.py` y `capX.py`. Los letreros 3D (`letrero`) se acomodan solos para no salirse del cuadro.

## Reglas
- Nunca usar canciones comerciales, ni unos segundos: YouTube bloquea en todo el mundo los Shorts de más de 1 minuto que tengan un reclamo de Content ID. La música se hace con el motor, salvo grabaciones con licencia libre comprobada que Ramssey haya aprobado, con su crédito en la descripción.
- Este repositorio es PÚBLICO: nunca guardar contraseñas, correos, teléfonos ni datos personales.
- Revisar `historias/` antes de escribir para no repetir ideas ni publicar dos veces.

## Publicación (Metricool, marca 9206212, zona America/Mexico_City)
- Redes de las historias: YouTube, TikTok y la página de Facebook Ramsseyyy. NUNCA publicar en Instagram (es personal) ni en la página de TAPORT.
- La página de Facebook correcta en getBrandSettings es facebookData 1693316847193382 (Ramsseyyy, verificada el 2026-12-23). Si sale otro número, no publicar en Facebook y avisar.
- Los videos y miniaturas van en `videos/`; Metricool los toma de https://raw.githubusercontent.com/ramsseyyy/historias-ram/main/videos/...
- YouTube: tipo short, categoría FILM_ANIMATION, no hecho para niños. TikTok: marcar isAigc.
- Programar YouTube, TikTok y Facebook en UNA sola publicación de Metricool (un createScheduledPost con los tres providers y youtubeData, tiktokData y facebookData), no una por red. El plan de Metricool es de paga desde el 2026-12-30 (lo confirmó Ramssey): ya no hay límite de 20 publicaciones al mes ni hace falta contarlas.
- Si una red falla, volver a programar solo esa red.
- UN video de Ram al día, a las 7:00 p. m. (Ramssey lo dejó en uno el 2026-12-30): la serie en curso o la siguiente historia del banco. Los de Relámpago van en sus propias cuentas, nunca en las de Ram. Anotar en `historias/publicados.md` qué salió, dónde y cuándo, para no repetir.
