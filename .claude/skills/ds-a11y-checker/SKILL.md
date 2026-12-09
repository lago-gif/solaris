---
name: ds-a11y-checker
description: Revisa la accesibilidad de un componente de src/components o de una pantalla de src/screens con las 4 reglas de docs/accesibilidad.md (contraste, teclado y foco visible, nombre accesible, y encabezados en orden y texto alternativo), da un informe por regla y arregla lo que falle. Úsala antes de dar por terminado un componente o una pantalla nuevos, cuando cambie su código, sus colores o sus tokens, y cuando alguien pida "revisar la accesibilidad". No cubre lo de la tabla "Lo que no se cubre" de docs/accesibilidad.md.
---

# ds-a11y-checker

## Alcance

Revisa **un componente** (`src/components/<Componente>.tsx`) **o una pantalla** (`src/screens/<pantalla>.tsx`) contra las **4 reglas** de `docs/accesibilidad.md`, **una a una y con evidencia**, y arregla lo que falle.

| Regla | Qué comprueba |
|---|---|
| 1. Contraste | Texto ≥ 4,5:1; iconos con significado, bordes de campos y anillo de foco ≥ 3:1; el color nunca va solo; texto ampliable al 200 % |
| 2. Teclado y foco visible | Todo se usa con Tab, Mayús + Tab, Enter, Espacio y Esc; orden lógico; anillo doble siempre visible; elementos nativos |
| 3. Nombre accesible | Cada botón, enlace y campo tiene nombre (texto visible > `label` > `aria-label`) |
| 4. Lectura con lector de pantalla | Un `h1`, niveles sin saltar, `Card` con `headingLevel`; texto alternativo en lo que tiene significado; `aria-hidden="true"` y `alt=""` en lo decorativo |

- **En un componente** se revisa el componente y sus historias. **En una pantalla** se revisa la pantalla entera (estructura, orden y encabezados) y, por cada componente del DS que usa, que lo use bien; el interior de esos componentes se da por revisado si su contrato dice que cumple.
- **Arregla con lo que ya existe**: tokens y componentes del DS, nunca valores sueltos (regla crítica 1 de `AGENTS.md`).
- **No cubre** lo de la tabla «Lo que no se cubre» de `docs/accesibilidad.md` (zona táctil, 320 px, movimiento reducido, tiempo, subtítulos, idioma, lenguaje sencillo, destellos, ayuda con errores). Si lo ves, **no lo arregles**: anótalo en el informe como «Fuera de alcance».
- **No decide por una persona**: un token nuevo o cambiado, un contrato cambiado o un componente nuevo se **proponen** en la PR y esperan aprobación (ver `AGENTS.md`, «Permisos»). Un fallo de contraste de un token se **informa**, no se arregla cambiando `tokens/tokens.json`; en el código, se cambia el token que usa el componente por otro que cumpla.
- Los tokens no se tocan aquí (regla crítica 5 de `AGENTS.md`: cambiarlos obliga a sincronizar Figma); si hace falta uno, se propone.

## Archivos que lee

- `docs/accesibilidad.md`: las 4 reglas, sus ejemplos y sus checklist. **Es la fuente**: si esta skill y el documento difieren, manda el documento.
- `src/components/<Componente>.tsx`, `.stories.tsx` y `.test.tsx`: el código, las historias (incluida **Teclado**) y los tests.
- `src/screens/<pantalla>.tsx`: la pantalla, si se revisa una.
- `contracts/<componente>.json`: `a11y` (rol, teclas, notas), `tokens`, `guidelines` y `content`.
- `docs/contraste.md` y `tokens/contrast-pairs.json`: el contraste de cada pareja de color ya calculado y sus reglas por grupos.
- `tokens/tokens.json` y `tokens/README.md` («Reglas de uso»): qué token usar para texto, icono, borde y fondo.
- `src/stories/a11y/keyboard.ts`: las comprobaciones comunes de teclado (`expectFocusRingVisible`, `active`).
- `.storybook/preview.ts`: `a11y: { test: 'error' }`, que hace que axe marque como fallida cualquier historia con un problema.
- `docs/prop-map.md`: los nombres de props al arreglar (`headingLevel`, `iconStart`…).

## Pasos

### 0. Delimitar

1. Pregunta (o deduce) **qué se revisa**: un componente o una pantalla. Si falta el nombre, para y pídelo.
2. Lee `docs/accesibilidad.md`, el contrato (si es un componente) y los archivos de código.
3. Lanza la base: `npm run contrast`, `npm test` y `npm run build`. Anota lo que ya falle antes de tocar nada, para no atribuirte ni perder fallos.
4. Para las comprobaciones que necesitan navegador (pasos 2 y 3), arranca `npm run storybook` o usa `npm run build-storybook` y abre las historias con Playwright (`/iframe.html?id=componentes-<componente>--<historia>`). Una pantalla sin historia se prueba con `npm run dev`.

### 1. Regla 1 · Contraste

1. **Colores.** Busca en el código cada color de texto, icono, borde y fondo. Debe salir de un **token semántico** (`text-text-…`, `bg-background-…`, `border-border-…`). Un color hex, uno de la paleta de Tailwind (`gray-400`) o un valor entre corchetes es un fallo (y de la regla crítica 1).
2. **Parejas.** Para cada texto y su fondo real (no sobre blanco), busca la pareja en `docs/contraste.md`: texto ≥ 4,5:1, iconos y bordes de campos ≥ 3:1. Revisa también **hover, desactivado, error y foco**. Si la pareja no está, calcúlala con `npm run contrast` tras añadirla a su grupo en `tokens/contrast-pairs.json` (eso es cambiar una regla de contraste: se propone en la PR) o con una prueba local de las dos luminancias, y dilo.
3. **El color nunca va solo.** Por cada estado (error, aviso, éxito, información, fuera de rango, tomado/no tomado) comprueba que tiene **texto o icono** además del color. Prueba: si quito el color, ¿dice lo mismo?
4. **Texto ampliable al 200 %.** Busca alturas y anchuras fijas en contenedores con texto (`h-10`, `h-[…]`, `overflow-hidden`), tamaños en `px` y `text-[…]`. La altura sale del relleno y del interlineado (`py-…` y `leading-…` de tokens). Si hay navegador, amplía el zoom al 200 % y haz una captura.

### 2. Regla 2 · Teclado y foco visible

1. **Elementos nativos.** Todo lo que se pulsa es `button`, `a` o `input`. Un `div` o `span` con `onClick` es un fallo. Un `tabIndex` positivo es un fallo.
2. **Foco.** Ningún `outline-none`, `outline: none` ni `focus:outline-0` sin el anillo doble que lo sustituya. Los elementos interactivos usan la clase generada (`focus-visible:focus-ring-button`, `focus-ring-input`…).
3. **Historia Teclado.** Comprueba que el componente tiene su historia **Teclado** y que **pasa** (panel **Interactions** en verde, o `npm run build-storybook` + test runner). Debe recorrer cada parte interactiva con Tab (y Mayús + Tab), activar con Enter y Espacio lo que toque y cerrar con Esc lo que se abre encima, y usar `expectFocusRingVisible` para exigir el anillo doble (3 capas de sombra). Si el componente tiene partes interactivas y **no** tiene esa historia, es un fallo: añádela con `src/stories/a11y/keyboard.ts`.
4. **Orden y trampas.** El orden del foco sigue el orden de lectura (el del DOM). Un elemento que atrapa el foco (un `Dialog`) lo **devuelve** al cerrarse y se sale de él con Esc.
5. **Pantalla.** En una pantalla, recorre todo con Tab y Mayús + Tab y apunta el orden: debe seguir el de lectura, sin saltos ni elementos inalcanzables.

### 3. Regla 3 · Nombre accesible

1. **Cada interactivo tiene nombre**, por orden de preferencia: texto visible, `label`, `aria-label`. Busca botones de solo icono sin `aria-label`, `<input>` sin `label` (en `Input` y `Textarea`, la prop `label`) y enlaces sin texto.
2. **Nada de placeholder como etiqueta**, y nada de nombres que digan cómo se usa («Haz clic aquí»): el nombre dice **qué hace** («Borrar nota»).
3. Si hay texto visible y `aria-label` a la vez, **dicen lo mismo**.
4. **Axe.** Abre el panel **Accessibility** de Storybook en cada historia del componente: **0 fallos** (`a11y: { test: 'error' }` ya marca las historias fallidas). En una pantalla sin historia, ejecuta axe sobre la página (`@axe-core/playwright` si está disponible; si no, di que no se ha podido y revisa a mano).

### 4. Regla 4 · Encabezados y texto alternativo

1. **Encabezados.** Lista los `h1`–`h6` en orden de aparición, incluidos los que genera `Card` (`h3` por defecto): debe haber **un solo `h1`**, ningún nivel saltado y cada `Card` con el `headingLevel` que le toca. Lo que parece un título (`text-heading`…) pero es `p` o `div` es un fallo.
2. **Texto alternativo.** Cada `<img>` con significado lleva `alt` descriptivo; las decorativas, `alt=""`. Cada icono con significado (sin texto al lado que diga lo mismo) lleva texto alternativo; los decorativos, `aria-hidden="true"` (los componentes del DS ya lo ponen en sus iconos).
3. **Lector de pantalla.** Si se puede, léelo con VoiceOver (`Cmd + F5`) o comprueba el árbol de accesibilidad con Playwright (`page.accessibility.snapshot()`): la pantalla debe entenderse sin verla.

### 5. Arreglar y volver a comprobar

1. Por cada fallo, **arregla en el código** con lo que ya existe: un token semántico que cumpla, el componente del DS (`Button` en vez de `div`), la prop (`headingLevel`, `label`, `aria-label`), el elemento nativo. No añadas valores sueltos, ni librerías, ni props con nombres fuera de `docs/prop-map.md`.
2. **Lo que no puedes arreglar solo** (hace falta un token nuevo, cambiar un contrato, un componente nuevo, un nombre nuevo del prop map, o contradice un ADR): no lo hagas; déjalo como «Propuesto» en el informe y en la PR, con la razón.
3. **Repite la comprobación** de cada regla arreglada. Una regla pasa solo si la prueba que falló ahora pasa; no la des por buena porque «debería».
4. Cierra con `npm run tokens -- --check`, `npm run contrast`, `npm run build` y `npm test`. Si cambiaste un contrato (`a11y.notes`), mantén `docs/componentes.md` al día.

## Resultado

Un **informe por regla**, en español y sin jerga, con este molde:

```markdown
# Informe de accesibilidad · <Componente o pantalla>

| Regla | Estado | Fallos | Arreglados |
|---|---|---|---|
| 1 · Contraste | ✅ / ❌ | 0 | 0 |
| 2 · Teclado y foco visible | ✅ / ❌ | 0 | 0 |
| 3 · Nombre accesible | ✅ / ❌ | 0 | 0 |
| 4 · Encabezados y texto alternativo | ✅ / ❌ | 0 | 0 |

## 1 · Contraste
- ✅ / ❌ <qué se ha comprobado> — evidencia (pareja y cifra, p. ej. `text.neutral.subtle` sobre `background.neutral` = 7,2:1)
- Arreglado: <qué> → <cómo> (`archivo:línea`)

## 2 · Teclado y foco visible
…

## 3 · Nombre accesible
…

## 4 · Encabezados y texto alternativo
…

## Propuesto (necesita a una persona)
- <un token, un contrato…> y por qué

## Fuera de alcance
- <lo que has visto de la tabla «Lo que no se cubre»>
```

- **Cada línea lleva su evidencia**: la cifra de contraste, el nombre de la historia, el resultado del panel Accessibility, el `archivo:línea`. Sin evidencia, no es un ✅.
- Los arreglos, en el código, en una rama y con su PR; en la PR, qué ha cambiado, por qué y cómo se nota, sin jerga.

## Checklist

Antes de terminar, comprueba y cuenta en el resultado:

- [ ] El informe tiene **una sección por cada una de las 4 reglas**, cada una con su estado y su evidencia.
- [ ] Todo color sale de un token semántico, y cada pareja de texto, icono o borde cumple su mínimo (4,5:1 y 3:1) también en hover, desactivado y error.
- [ ] Ningún estado se comunica solo con color, y nada con texto tiene una altura fija.
- [ ] Todo lo interactivo es un elemento nativo, ningún `tabIndex` positivo y ningún foco quitado sin anillo doble.
- [ ] La historia **Teclado** existe y pasa, y el anillo doble se ve.
- [ ] Cada botón, enlace y campo tiene nombre, y los de solo icono, `aria-label`.
- [ ] El panel **Accessibility** no marca fallos en ninguna historia.
- [ ] Un solo `h1`, niveles sin saltar y cada `Card` con su `headingLevel`.
- [ ] Imágenes e iconos con significado, con texto alternativo; los decorativos, ocultos (`alt=""` o `aria-hidden="true"`).
- [ ] Cada fallo arreglado se ha vuelto a comprobar y pasa; los que no se pueden arreglar sin una decisión de una persona están en «Propuesto».
- [ ] Lo de «Lo que no se cubre» está como «Fuera de alcance», no arreglado.
- [ ] `npm run tokens -- --check`, `npm run contrast`, `npm run build` y `npm test` pasan.
