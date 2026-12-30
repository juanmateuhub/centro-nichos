# Taller de vídeo del Centro de nichos

Produce un vídeo vertical (1080x1920, 30 fps, 30-60 s) con voz, subtítulos por palabra, animación plana, música y efectos.

**Rapidez:** haz UNA sola revisión de fotogramas (unos 20, con todas las escenas) y una corrección; después renderiza y entrega. No repitas renders por detalles menores.

**Elige el motor:** si el `style` del nicho dice «MOTOR: mundo 3D con personajes 2D», haz el paso 1 y sigue `mundo/GUIA.md` en lugar de los pasos 2-6. Las reglas finales de subida (ligero.mp4 en `light`, menos de 32 MB) valen para los dos.

1. `bash preparar.sh` (una vez).
2. Escribe `guion.json` a partir del guion: una línea por idea, números en letra, y `voz` según el número con que empieza la voz elegida (1 si no hay). `python3 voz.py guion.json` imprime lo que se entiende de cada línea (cerca de 1.0 = clara) y el índice de cada palabra. Si una línea sale mal, cámbiale la redacción y repite.
3. Lee entero `escenas.ejemplo.js` y `motor.js`. Lee también `ejemplos/pulpos.escenas.js`: es el modelo de ritmo y acabado, y puedes copiar tal cual sus piezas (`pul`, `cria`, `perro`, `tent`, `mar`, `clase`, `OB`, `hud`, `kf`, `AUSd`…). Escribe un `escenas.js` NUEVO para este tema. Define:
   - `S`: lista de `[inicio, t => svg]`, una escena por línea o por golpe. Usa `A(i)`, `B(i)` (inicio/fin de línea) y `WT(i,k)` (palabra k) para que cada cosa ocurra cuando se dice.
   - `C`: por línea, índices de palabra donde empieza cada subtítulo (2-4 palabras cada uno).
   - `SRC`: `[desde, hasta, 'Fuente: …']` si hay datos reales; `[]` si no.
   - Opcional: `hud(t)` (marcador o contador que evoluciona con la historia, muy recomendable) y `CORTE`.
   Reutiliza `man`, `ant`, `gen`, `stamp`, `rays`, `bg`, `rr`, `ci`, `el`, `ln`, `tx`, `g`; dibuja personajes nuevos y originales para el tema. Nada de personajes ni marcas conocidas, ni personas reales.
4. `python3 -c "import json;open('t.js','w').write('const T='+open('t.json').read())"` y `python3 render.py s 1 5 9 …` saca fotogramas s00.jpg… Míralos y corrige: texto cortado, cosas tapadas, ropa del mismo color que el fondo.
5. Copia `sonido.ejemplo.py` a `sonido.py`, ajústalo a los tiempos nuevos y ejecútalo: deja `mix.wav`.
6. `bash montar.sh salida.mp4`. Mira `repaso.jpg`. El archivo debe pesar menos de 32 MB. También sale `ligero.mp4` (menos de 3,7 MB), que es el que se publica: súbelo con upload_asset junto a los otros y guarda su opaque_id en el campo `light` del vídeo, en el mismo update que `asset` y `poster`.

Reglas de diseño: la primera imagen ya cuenta el conflicto y lleva título; un color dominante por escena, contrastes fuertes; subtítulos en y≈1400; nada importante por debajo de y=1600 ni pegado a la derecha (lo tapan los botones de la app); un cambio visual cada 2-3 s; remate con una pregunta de dos bandos.
Datos: solo los que estén en «facts» o se puedan verificar buscando. Las historias inventadas llevan «Caso hipotético» en pantalla.
