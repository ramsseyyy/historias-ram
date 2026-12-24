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
- Unir narrador y personajes en el sandbox de ElevenLabs. La transcripción de ElevenLabs cobra: usar `motor/transcribir.py` (sherpa-onnx, whisper small) cuando se pueda.

## Pasos (en `motor/`)
1. `npm install three@0.160 esbuild`. Instalar playwright para Python si falta.
2. Guardar la voz en `audio/voz.mp3` y los tiempos de cada palabra en `audio/palabras.json`.
3. Escribir las tomas en `src/main4.js` (lista SHOTS: segundo de inicio y función). Escenarios en `src/casa.js`.
4. `bash pr.sh prueba all` saca una imagen por toma: MIRARLAS y corregir antes del render.
5. `python3 render5.py 0` y `python3 render5.py 1` a la vez (unos 20 minutos).
6. `python3 audioE.py`, `python3 subsE.py`, `python3 capR.py`, y `bash armar.sh`.
7. Revisar fotogramas del video final y transcribirlo para confirmar que la voz se entiende.

## Reglas
- Este repositorio es PÚBLICO: nunca guardar contraseñas, correos, teléfonos ni datos personales.
- Revisar `historias/` antes de escribir para no repetir ideas ni publicar dos veces.

## Publicación (Metricool, marca 9206212, zona America/Mexico_City)
- Redes de las historias: YouTube, TikTok y la página de Facebook Ramsseyyy. NUNCA publicar en Instagram (es personal) ni en la página de TAPORT.
- Los videos y miniaturas van en `videos/`; Metricool los toma de https://raw.githubusercontent.com/ramsseyyy/historias-ram/main/videos/...
- YouTube: tipo short, categoría FILM_ANIMATION, no hecho para niños. TikTok: marcar isAigc.
- Un video al día. Anotar en `historias/publicados.md` qué salió, dónde y cuándo, para no repetir.
