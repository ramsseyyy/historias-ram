# Historias de Ram: guía para hacer cada video

Canal de VARIEDAD: videos verticales de historias animadas en español de México (terror, comedia, tristeza, misterio y otros géneros), con muñecos de bloques hechos en 3D por código (three.js). Las historias son siempre originales: no copiar historias, personajes ni voces de otras personas.

## Estilo fijo
- Protagonista: Ram (`motor/src/ram.js`): morenito, ojos negros, mechón rojo, capucha amarilla con olas de mar y "RAM" chico. No cambiar su diseño.
- 1080x1920, 30 fps, más de un minuto (1:20 a 1:40).
- Gancho en la primera frase, una duda a la mitad, final que deja pregunta. Cerrar con una pregunta grande y "PARTE N EN MI PERFIL" si continúa.
- Subtítulos Poppins palabra por palabra, con color y brillo. Cada personaje que habla tiene su color. Nunca deben tapar bocas ni textos importantes.
- Miniatura: nombre de la historia, "PARTE N" en amarillo y una pregunta. Va como último medio segundo del video.
- Sin groserías, sangre ni suicidio. Variar mucho escenarios, estructura y sustos entre historias.

## Géneros
- El canal NO es solo de terror. Alternar géneros entre historias y no hacer dos seguidas del mismo, salvo las partes de una misma historia.
- Ajustar a cada género la luz, la música, los colores de subtítulos y la actuación del narrador. Terror: oscuro y tenso. Comedia: colores vivos, ritmo rápido y remate. Tristeza: luz cálida, música suave y un final que conmueva. Misterio: intriga y pistas.
- Los hashtags y la descripción van según el género; no poner #terror en las que no lo son.

## Voces (ElevenLabs, modelo eleven_v4, una sola toma)
- Narrador: "Narrador Misterio Historias" `EPJrBC5z0grkRl2umx2Y`
- Mamás: Laura D `0TMU0XAYky7JI2rdHId5`
- La animación NO se hace con ElevenLabs; solo la voz.
- Generar el narrador con TODO el guion (incluidas las frases de los personajes entre comillas) y aparte los personajes con [long pause] entre frases.
- Descargar directo: `creative_get_flow_run_status` con los session_ids da `download_url`; bajar con curl (elevenlabsusercontent.com está permitido). Los tiempos por palabra del narrador salen de `creative_transcribe_audio` (unos 165 créditos).
- Unir con `motor/unir.py CARPETA` y un `plan.json` (ejemplo en `historias/mama-esta-abajo/parte-2-plan.json`). Genera `audio/voz.mp3` y `audio/palabras.json`.
- Gasto normal por video: unos 800 créditos. Antes de generar, revisar el saldo con `account_get_usage`; si quedan menos de 2,000, no generar y avisar.

## Pasos (en `motor/`)
1. `npm install three@0.160 esbuild`. Instalar playwright para Python si falta.
2. Voces y `unir.py` (arriba).
3. Copiar el último `src/mainN.js` (hoy `main5.js`) a uno nuevo y escribir ahí las tomas: lista SHOTS con el segundo de inicio y la función; termina con 'final' y 'mini'. Escenarios en `src/casa.js` (recámara con clóset, pasillo y escalera, cocina, casa por fuera, sala con puerta); agregar los que pida la historia. Crear también su `indexN.html`, `shotN.py` y `prN.sh`.
4. `bash pr6.sh /tmp/prueba all` saca una imagen por toma: MIRARLAS todas y corregir antes del render. Fallas comunes: cabeza tapando la cara de otro, tomas muy oscuras, manos o brazos atravesados.
5. `python3 render5.py 0 index5.html sc6` y `python3 render5.py 1 index5.html sc6` a la vez, en segundo plano (unos 20 minutos); esperar en primer plano.
6. Sonido (`audioF.py`), subtítulos (`subsF.py`), miniatura (`capS.py`): copiar y ajustar tiempos.
7. `bash armar.sh SALIDA.mp4 MINIATURA.png sc6 mixF.wav subsF.ass`
8. Revisar unos 30 fotogramas del video final. Los subtítulos no deben tapar bocas, el celular ni la miniatura.

## Reglas
- Este repositorio es PÚBLICO: nunca guardar contraseñas, correos, teléfonos ni datos personales.
- Revisar `historias/` antes de escribir para no repetir ideas ni publicar dos veces.

## Publicación (Metricool, marca 9206212, zona America/Mexico_City)
- Redes de las historias: YouTube, TikTok y la página de Facebook Ramsseyyy. NUNCA publicar en Instagram (es personal) ni en la página de TAPORT.
- La página de Facebook correcta en getBrandSettings es facebookData 1693316847193382 (Ramsseyyy, verificada el 2026-12-23). Si sale otro número, no publicar en Facebook y avisar.
- Los videos y miniaturas van en `videos/`; Metricool los toma de https://raw.githubusercontent.com/ramsseyyy/historias-ram/main/videos/...
- YouTube: tipo short, categoría FILM_ANIMATION, no hecho para niños. TikTok: marcar isAigc.
- Programar YouTube, TikTok y Facebook en UNA sola publicación de Metricool (un createScheduledPost con los tres providers y youtubeData, tiktokData y facebookData), no una por red. Ramssey lo pidió el 2026-12-23 para gastar menos del límite gratis de 20 al mes, que se reinicia el día 1.
- Si una red falla, volver a programar solo esa red.
- Un video al día. Anotar en `historias/publicados.md` qué salió, dónde y cuándo, para no repetir.
