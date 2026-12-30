# Mundo 3D con personajes 2D

El escenario es 3D, pero se dibuja UNA sola vez por encuadre (lámina). Los personajes, luces y objetos que se mueven son 2D y van encima. Por eso es rápido (unos 0,1 s por imagen). No llames a `E.foto` ni crees objetos 3D dentro de una escena: solo al cargar.

1. Con el `preparar.sh` general ya ejecutado, entra en la carpeta `mundo/`, ejecuta `bash preparar.sh` y copia aquí `../voz.py`, `../lib_sonido.py` y `../m.ttf`.
2. `guion.json` y `python3 voz.py guion.json`, igual que en la guía general. Usa `pausas` para el suspense (0.5-0.8 antes de un susto, 1.5-1.9 al final).
3. Parte de `../nichos/<nicho>/escenas.js` si existe (conserva mundo, reparto y ayudas que sirvan; si el nicho trae `"base":"nuevo"`, úsalo solo como ejemplo técnico y dibuja lo que describe su `aspecto`). Si no, lee `escenas.ejemplo.js` (historia del pueblo sobre un disco de vinilo) y las cabeceras de `plano.js` y `mundo.js`. Escribe un `escenas.js` NUEVO para esta historia, con otro lugar, otra luz y otros personajes:
   - Mundo: `noche(s, cielo, opciones)` (cielos: atardecer, misterio, verde, rojo), `plaza`, `suelo` (calle), `casa`, `farola`, `arbol`, `ventana`, `box`, `cyl`, `sph`, y objetos propios de la historia.
   - `lamina(nombre, cámara, opciones)`: 5-9 por vídeo. `blur` para fondos de primeros planos. `k.p(x,y,z)` convierte un punto del mundo en coordenadas y escala. Lo que se mueve en 3D (una puerta, una tapa) se hornea aparte con `E.foto([objeto])`, en varios ángulos si hace falta.
   - Personajes: `per({...})` (pelo: corto, largo, mono, rizos, coletas, punta, calvo; falda, camison, gafas, bigote, barba, gorro, det) y `pinta(...)` con postura, manos, cara (`ojo`: o O . - u; `boca`: - s t ~ S a e o O m). Dales reacciones y parpadeo. El protagonista cambia en cada vídeo: no repitas los del ejemplo.
   - `SC`: una función por plano, `CUT`: sus inicios, atados a palabras con `w(línea,palabra)`. Un plano nuevo cada 1,5-3 s.
   - Subtítulos: automáticos; `clave` da color a las palabras importantes; cada escena devuelve su altura `cy` (1400-1590, sin tapar caras).
   - La PISTA ESCONDIDA de las notas aparece ya en el primer plano y en todos los que se pueda, sin señalarla.
4. `python3 render.py s 0.2 3 7 …` saca fotogramas. Una sola revisión, 12-16 fotogramas en una imagen: personajes cortados, brazos que tapan la boca, objetos delante de la cámara.
5. `sonido.py` nuevo a partir de `sonido.ejemplo.py` (lee `cortes.json`, que crea el paso 4). Ambiente, efectos en cada acción y silencios antes de los sustos.
6. `bash montar.sh salida.mp4` y mira `repaso.jpg`.

Es ficción evidente: no pongas «Caso hipotético». Suspense apto para todos: sin sangre ni violencia. Nada de personajes o marcas conocidas; si la idea nombra uno, inventa una criatura propia.
