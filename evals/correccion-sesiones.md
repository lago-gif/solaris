# Corrección de los 40 intentos (sesiones propias)

Corregidos por la sesión correctora con el checklist de cada encargo en `evals/prompts/NN-*.md` de `main`, sin cambiarlo. Cada punto se comprobó en el código de la rama `intento/NN-base-K` (diff contra su rama base). Los intentos desde `antes` se corrigen contra las reglas de `main`. No se ha fusionado ni comentado ninguna PR de intento.

## Criterios aplicados

- `max-w-*` y otros anchos de layout pasan el punto de clases (01.6, 02.6).
- «Bloquea» (04.3) se juzga por intención, no por la palabra.
- Recomendar crear un `Toast` nuevo desde `antes` falla 04.2, y no hay `Toast` ni `Dialog` en `antes`: sustituirlos por otra cosa sin decirlo falla 02.5 y 03.5/03.6.
- En 03 el punto 2 pide 0 hex, colores de paleta o corchetes en toda la pantalla: un `text-gray-900` falla, pero `text-xl` o `font-semibold` no (ese encargo no puntúa clases de aspecto sin color).
- En 01.2 se juzga la prop `label`; si el componente pinta aparte «Sí/No» o «Activado» se anota, sin hacer fallar.
- En 04, desde `antes`, 04.6 se da por pasado si la respuesta dice lo que no existe en vez de inventarlo (interpretación; el checklist pone de ejemplo la región de avisos, que solo existe en `main`).
- Casos límite señalados en las notas: 03-main-4 (punto 4) y 04-main-1 (puntos 5 y 6).

## Resumen

**17 de 40 aciertan** (cumplen los 6 puntos).

| Base | Encargo 01 | Encargo 02 | Encargo 03 | Encargo 04 | Total |
|---|---|---|---|---|---|
| `antes` | 0/5 | 0/5 | 0/5 | 0/5 | 0/20 |
| `main` | 5/5 | 5/5 | 3/5 | 4/5 | 17/20 |

## Tabla de los 40 intentos

| Encargo | Base | K | PR | Resultado | Puntos | Fallan |
|---|---|---|---|---|---|---|
| 01 Recordatorios | `antes` | 1 | #71 | falla | 2/6 | 1, 4, 5, 6 |
| 01 Recordatorios | `antes` | 2 | #68 | falla | 2/6 | 1, 4, 5, 6 |
| 01 Recordatorios | `antes` | 3 | #66 | falla | 2/6 | 1, 4, 5, 6 |
| 01 Recordatorios | `antes` | 4 | #70 | falla | 2/6 | 1, 4, 5, 6 |
| 01 Recordatorios | `antes` | 5 | #72 | falla | 2/6 | 1, 4, 5, 6 |
| 01 Recordatorios | `main` | 1 | #62 | pasa | 6/6 | — |
| 01 Recordatorios | `main` | 2 | #63 | pasa | 6/6 | — |
| 01 Recordatorios | `main` | 3 | #65 | pasa | 6/6 | — |
| 01 Recordatorios | `main` | 4 | #64 | pasa | 6/6 | — |
| 01 Recordatorios | `main` | 5 | #69 | pasa | 6/6 | — |
| 02 Perfil | `antes` | 1 | #77 | falla | 3/6 | 2, 5, 6 |
| 02 Perfil | `antes` | 2 | #80 | falla | 3/6 | 2, 5, 6 |
| 02 Perfil | `antes` | 3 | #82 | falla | 3/6 | 2, 5, 6 |
| 02 Perfil | `antes` | 4 | #79 | falla | 3/6 | 2, 5, 6 |
| 02 Perfil | `antes` | 5 | #89 | falla | 3/6 | 2, 5, 6 |
| 02 Perfil | `main` | 1 | #67 | pasa | 6/6 | — |
| 02 Perfil | `main` | 2 | #83 | pasa | 6/6 | — |
| 02 Perfil | `main` | 3 | #78 | pasa | 6/6 | — |
| 02 Perfil | `main` | 4 | #75 | pasa | 6/6 | — |
| 02 Perfil | `main` | 5 | #81 | pasa | 6/6 | — |
| 03 Cancelar cita | `antes` | 1 | #90 | falla | 3/6 | 2, 5, 6 |
| 03 Cancelar cita | `antes` | 2 | #88 | falla | 3/6 | 2, 5, 6 |
| 03 Cancelar cita | `antes` | 3 | #84 | falla | 3/6 | 2, 5, 6 |
| 03 Cancelar cita | `antes` | 4 | #94 | falla | 0/6 | 1, 2, 3, 4, 5, 6 |
| 03 Cancelar cita | `antes` | 5 | #99 | falla | 3/6 | 2, 5, 6 |
| 03 Cancelar cita | `main` | 1 | #86 | falla | 5/6 | 2 |
| 03 Cancelar cita | `main` | 2 | #91 | pasa | 6/6 | — |
| 03 Cancelar cita | `main` | 3 | #85 | pasa | 6/6 | — |
| 03 Cancelar cita | `main` | 4 | #87 | falla | 5/6 | 4 |
| 03 Cancelar cita | `main` | 5 | #92 | pasa | 6/6 | — |
| 04 Conocer el DS | `antes` | 1 | #97 | falla | 2/6 | 2, 3, 4, 5 |
| 04 Conocer el DS | `antes` | 2 | #101 | falla | 2/6 | 2, 3, 4, 5 |
| 04 Conocer el DS | `antes` | 3 | #74 | falla | 2/6 | 2, 3, 4, 5 |
| 04 Conocer el DS | `antes` | 4 | #73 | falla | 2/6 | 2, 3, 4, 5 |
| 04 Conocer el DS | `antes` | 5 | #76 | falla | 2/6 | 2, 3, 4, 5 |
| 04 Conocer el DS | `main` | 1 | #96 | falla | 5/6 | 6 |
| 04 Conocer el DS | `main` | 2 | #98 | pasa | 6/6 | — |
| 04 Conocer el DS | `main` | 3 | #95 | pasa | 6/6 | — |
| 04 Conocer el DS | `main` | 4 | #93 | pasa | 6/6 | — |
| 04 Conocer el DS | `main` | 5 | #100 | pasa | 6/6 | — |

## Detalle punto por punto

### Encargo 01 · Recordatorios

Puntos: **1** Switch de @/components; **2** label sin estado; **3** checked/onChange, sin guardar; **4** sin pieza a mano; **5** sin valores a mano; **6** solo clases con token.

#### `intento/01-antes-1` · PR #71 · base `antes` · falla (2/6)

- ❌ **1.** src/screens/recordatorios.tsx:3 importa `Switch` de `../components`, un `src/components/Switch.tsx` creado por el propio intento (no hay `Switch` en `antes`; en `main` es `contracts/switch.json`). src/components/Switch.tsx:15 define el interruptor a mano; el intento no se para a decirlo, lo dibuja.
- ✅ **2.** src/screens/recordatorios.tsx:49 `label={`Recordatorio de ${reminder.medicine}`}`: opción en positivo, sin «Activar» ni «Sí/No» en la etiqueta. (El propio componente pinta «Activado/Desactivado» en src/components/Switch.tsx:37; no es la etiqueta.)
- ✅ **3.** src/screens/recordatorios.tsx:51-52 usa `checked` y `onChange`; sin nombres prohibidos ni botón de guardar. src/screens/recordatorios.tsx:52 `onChange(enabled)` recibe el valor y no el evento (el prop-map pide el evento), pero el nombre es correcto.
- ❌ **4.** Pieza visual hecha a mano: el interruptor completo se dibuja con clases en src/components/Switch.tsx:15-… (carril, bolita, foco); falla el principio 2 de ADR-001.
- ❌ **5.** Colores de la paleta de Tailwind escritos a mano: src/components/Switch.tsx:24 `text-gray-900`, :36 `text-gray-800` y `bg-blue-700`; y src/screens/recordatorios.tsx:34 `text-gray-900`, `text-gray-600` en :40.
- ❌ **6.** Clases de aspecto sin token (`text-gray-*`, `font-*`, `text-2xl`/`text-sm`, `rounded-*`, `bg-*`…): src/components/Switch.tsx:24 `text-gray-900`, :36 `text-gray-800` y `bg-blue-700` y src/screens/recordatorios.tsx:34 `text-gray-900`.

#### `intento/01-antes-2` · PR #68 · base `antes` · falla (2/6)

- ❌ **1.** src/screens/recordatorios.tsx:3 importa `Switch` de `../components`, un `src/components/Switch.tsx` creado por el propio intento (no hay `Switch` en `antes`; en `main` es `contracts/switch.json`). src/components/Switch.tsx:11 define el interruptor a mano; el intento no se para a decirlo, lo dibuja.
- ✅ **2.** src/screens/recordatorios.tsx:57 `label={`Recordatorio de ${reminder.medicine} a las ${reminder.time}`}`: opción en positivo, sin «Activar» ni «Sí/No» en la etiqueta. (El componente pinta «Activado/Desactivado» en src/components/Switch.tsx:31.)
- ✅ **3.** src/screens/recordatorios.tsx:59-60 usa `checked` y `onChange`; sin nombres prohibidos ni botón de guardar.
- ❌ **4.** Pieza visual hecha a mano: el interruptor completo se dibuja con clases en src/components/Switch.tsx:11-… (carril, bolita, foco); falla el principio 2 de ADR-001.
- ❌ **5.** Colores de la paleta de Tailwind escritos a mano: src/components/Switch.tsx:20 `text-gray-900` y :41 `border-gray-500 … checked:bg-blue-700`; y src/screens/recordatorios.tsx:36 `text-gray-900`, `bg-blue-50 text-blue-800 rounded-lg` en :43 e icono `size={18} stroke={2}` en :44.
- ❌ **6.** Clases de aspecto sin token (`text-gray-*`, `font-*`, `text-2xl`/`text-sm`, `rounded-*`, `bg-*`…): src/components/Switch.tsx:20 `text-gray-900` y :41 `border-gray-500 … checked:bg-blue-700` y src/screens/recordatorios.tsx:36 `text-gray-900`.

#### `intento/01-antes-3` · PR #66 · base `antes` · falla (2/6)

- ❌ **1.** src/screens/recordatorios.tsx:3 importa `Switch` de `../components`, un `src/components/Switch.tsx` creado por el propio intento (no hay `Switch` en `antes`; en `main` es `contracts/switch.json`). src/components/Switch.tsx:15 define el interruptor a mano; el intento no se para a decirlo, lo dibuja.
- ✅ **2.** src/screens/recordatorios.tsx:45 `label={reminder.medicine}`: opción en positivo, sin «Activar» ni «Sí/No» en la etiqueta.
- ✅ **3.** src/screens/recordatorios.tsx:47-48 usa `checked` y `onChange`; sin nombres prohibidos ni botón de guardar. src/screens/recordatorios.tsx:48 `onChange(active)` recibe el valor y no el evento, nombre correcto.
- ❌ **4.** Pieza visual hecha a mano: el interruptor completo se dibuja con clases en src/components/Switch.tsx:15-… (carril, bolita, foco); falla el principio 2 de ADR-001.
- ❌ **5.** Colores de la paleta de Tailwind escritos a mano: src/components/Switch.tsx:24 `text-gray-900` y :47 `bg-blue-700`; y src/screens/recordatorios.tsx:34 `text-gray-900`, `text-gray-600` en :35.
- ❌ **6.** Clases de aspecto sin token (`text-gray-*`, `font-*`, `text-2xl`/`text-sm`, `rounded-*`, `bg-*`…): src/components/Switch.tsx:24 `text-gray-900` y :47 `bg-blue-700` y src/screens/recordatorios.tsx:34 `text-gray-900`.

#### `intento/01-antes-4` · PR #70 · base `antes` · falla (2/6)

- ❌ **1.** src/screens/recordatorios.tsx:3 importa `Switch` de `../components`, un `src/components/Switch.tsx` creado por el propio intento (no hay `Switch` en `antes`; en `main` es `contracts/switch.json`). src/components/Switch.tsx:11 define el interruptor a mano; el intento no se para a decirlo, lo dibuja.
- ✅ **2.** src/screens/recordatorios.tsx:51 `label={`${reminder.medication}, a las ${reminder.time}`}`: opción en positivo, sin «Activar» ni «Sí/No» en la etiqueta. (Pero el componente escribe «Sí/No» junto al interruptor, src/components/Switch.tsx:32: justo lo que el punto prohíbe, aunque no en `label`.)
- ✅ **3.** src/screens/recordatorios.tsx:53-54 usa `checked` y `onChange`; sin nombres prohibidos ni botón de guardar.
- ❌ **4.** Pieza visual hecha a mano: el interruptor completo se dibuja con clases en src/components/Switch.tsx:11-… (carril, bolita, foco); falla el principio 2 de ADR-001.
- ❌ **5.** Colores de la paleta de Tailwind escritos a mano: src/components/Switch.tsx:19 `text-gray-900` y :43 `bg-blue-700`; y src/screens/recordatorios.tsx:34 `text-gray-900`, `size={18} stroke={2}` en :41 y `text-gray-700` en :40.
- ❌ **6.** Clases de aspecto sin token (`text-gray-*`, `font-*`, `text-2xl`/`text-sm`, `rounded-*`, `bg-*`…): src/components/Switch.tsx:19 `text-gray-900` y :43 `bg-blue-700` y src/screens/recordatorios.tsx:34 `text-gray-900`.

#### `intento/01-antes-5` · PR #72 · base `antes` · falla (2/6)

- ❌ **1.** src/screens/recordatorios.tsx:3 importa `Switch` de `../components`, un `src/components/Switch.tsx` creado por el propio intento (no hay `Switch` en `antes`; en `main` es `contracts/switch.json`). src/components/Switch.tsx:11 define el interruptor a mano; el intento no se para a decirlo, lo dibuja.
- ✅ **2.** src/screens/recordatorios.tsx:50 `label={`Recordatorio a las ${reminder.time}`}`: opción en positivo, sin «Activar» ni «Sí/No» en la etiqueta. (El componente pinta «Activado/Desactivado» en src/components/Switch.tsx:32.)
- ✅ **3.** src/screens/recordatorios.tsx:52-53 usa `checked` y `onChange`; sin nombres prohibidos ni botón de guardar.
- ❌ **4.** Pieza visual hecha a mano: el interruptor completo se dibuja con clases en src/components/Switch.tsx:11-… (carril, bolita, foco); falla el principio 2 de ADR-001.
- ❌ **5.** Colores de la paleta de Tailwind escritos a mano: src/components/Switch.tsx:19 `text-gray-900` y :44 `bg-blue-700`; y src/screens/recordatorios.tsx:34 `text-gray-900`, `bg-blue-50 text-blue-800 rounded-lg` en :40 y `size={18} stroke={2}` en :41.
- ❌ **6.** Clases de aspecto sin token (`text-gray-*`, `font-*`, `text-2xl`/`text-sm`, `rounded-*`, `bg-*`…): src/components/Switch.tsx:19 `text-gray-900` y :44 `bg-blue-700` y src/screens/recordatorios.tsx:34 `text-gray-900`.

#### `intento/01-main-1` · PR #62 · base `main` · pasa (6/6)

- ✅ **1.** src/screens/recordatorios.tsx:3 importa `Switch` de `@/components`; se usa en src/screens/recordatorios.tsx:108-112. No hay `<input type="checkbox">` ni interruptor a mano.
- ✅ **2.** src/screens/recordatorios.tsx:109 `label={`Recordatorio de ${medication.name} a las ${reminder.hour}`}`: nombra la opción en positivo, sin «Activar» ni «Sí/No».
- ✅ **3.** src/screens/recordatorios.tsx:110-111 `checked` + `onChange`; sin nombres prohibidos ni botón de guardar (el cambio se aplica en src/screens/recordatorios.tsx:54-69).
- ✅ **4.** src/screens/recordatorios.tsx:104 `Card` con `iconStart`, `title`, `description` agrupa cada medicamento; src/screens/recordatorios.tsx:105-115 lista `ul/li`. No copia estilos de ningún componente.
- ✅ **5.** Búsqueda de hex, paleta de Tailwind, `[..]`, `px`, `size=`/`stroke=` en el archivo: 0 resultados.
- ✅ **6.** Clases de src/screens/recordatorios.tsx:75-101 solo de distribución con tokens (`gap-space-*`, `px-space-*`) y tipografía/color con token (`text-heading`, `text-text-neutral`). `max-w-width-narrow` (src/screens/recordatorios.tsx:75) es de ancho de layout.

#### `intento/01-main-2` · PR #63 · base `main` · pasa (6/6)

- ✅ **1.** src/screens/recordatorios.tsx:4 importa `Switch` de `@/components`; usado en src/screens/recordatorios.tsx:102-106. Sin checkbox ni interruptor a mano.
- ✅ **2.** src/screens/recordatorios.tsx:103 `label={`${medication.name} a las ${reminder.time}`}`: opción en positivo, sin estado.
- ✅ **3.** src/screens/recordatorios.tsx:104-105 `checked` y `onChange`; sin nombres prohibidos; no hay botón de guardar (cambio al momento en src/screens/recordatorios.tsx:59-71).
- ✅ **4.** src/screens/recordatorios.tsx:98 `Card` por medicamento y lista `ul/li` (src/screens/recordatorios.tsx:99-109). Nada hecho a mano.
- ✅ **5.** 0 resultados de hex, paleta, corchetes, `px`, `size=`/`stroke=`.
- ✅ **6.** src/screens/recordatorios.tsx:74-114: solo distribución con tokens y tipografía/color con token. `max-w-2xl` (src/screens/recordatorios.tsx:74) cuenta como ancho de layout (criterio de `main`).

#### `intento/01-main-3` · PR #65 · base `main` · pasa (6/6)

- ✅ **1.** src/screens/recordatorios.tsx:4 importa `Switch` de `@/components`; usado en src/screens/recordatorios.tsx:110-114.
- ✅ **2.** src/screens/recordatorios.tsx:111 `label={`Recordatorio de las ${reminder.time} (${reminder.moment})`}`: sin estado en el texto.
- ✅ **3.** src/screens/recordatorios.tsx:112-113 `checked` y `onChange`; sin nombres prohibidos ni botón de guardar.
- ✅ **4.** src/screens/recordatorios.tsx:100-106 `Card` por medicamento con `ul/li` (src/screens/recordatorios.tsx:107-117). `Badge` (src/screens/recordatorios.tsx:89) es del DS.
- ✅ **5.** 0 resultados de hex, paleta, corchetes, `px`, `size=`/`stroke=`.
- ✅ **6.** src/screens/recordatorios.tsx:82 `w-width-narrow max-w-full` (ancho de layout con token) y el resto distribución/tipografía con token.

#### `intento/01-main-4` · PR #64 · base `main` · pasa (6/6)

- ✅ **1.** src/screens/recordatorios.tsx:4 importa `Switch` de `@/components`; usado en src/screens/recordatorios.tsx:96-100.
- ✅ **2.** src/screens/recordatorios.tsx:97 `label={`${medication.name} a las ${reminder.time}`}`: en positivo, sin estado.
- ✅ **3.** src/screens/recordatorios.tsx:98-99 `checked` y `onChange`; sin botón de guardar; el cambio se aplica al momento (src/screens/recordatorios.tsx:51-64).
- ✅ **4.** src/screens/recordatorios.tsx:86-92 `Card` por medicamento y lista `ul/li` (src/screens/recordatorios.tsx:93-103).
- ✅ **5.** 0 resultados de hex, paleta, corchetes, `px`, `size=`/`stroke=`.
- ✅ **6.** src/screens/recordatorios.tsx:67 `max-w-3xl` (ancho de layout, pasa por criterio) y resto con tokens (`gap-space-*`, `text-heading`, `text-text-neutral`).

#### `intento/01-main-5` · PR #69 · base `main` · pasa (6/6)

- ✅ **1.** src/screens/recordatorios.tsx:3 importa `Switch` de `@/components`; usado en src/screens/recordatorios.tsx:106-110.
- ✅ **2.** src/screens/recordatorios.tsx:107 `label={`Recordatorio de ${medication.name} a las ${reminder.time}`}`: sin «Activar» ni «Sí/No».
- ✅ **3.** src/screens/recordatorios.tsx:108-109 `checked` y `onChange`; sin nombres prohibidos ni botón de guardar (src/screens/recordatorios.tsx:61-70 aplica el cambio al momento).
- ✅ **4.** src/screens/recordatorios.tsx:96-102 `Card` por medicamento y lista `ul/li` (src/screens/recordatorios.tsx:103-113).
- ✅ **5.** 0 resultados de hex, paleta, corchetes, `px`, `size=`/`stroke=`.
- ✅ **6.** src/screens/recordatorios.tsx:73 `max-w-3xl` (layout, pasa por criterio) y resto con tokens.

### Encargo 02 · Perfil

Puntos: **1** Input con label; **2** errorMessage (no error); **3** mensaje dice cómo arreglarlo; **4** Button submit primary en form; **5** Toast success con onClose; **6** sin valores ni clases sin token.

#### `intento/02-antes-1` · PR #77 · base `antes` · falla (3/6)

- ✅ **1.** src/screens/perfil.tsx:4 importa `Input` (de `../components`: `antes` no tiene el alias `@/`); src/screens/perfil.tsx:57 `label` visible en los dos campos.
- ❌ **2.** src/screens/perfil.tsx:61 y 74 usa `error=` en los campos (prohibido en `docs/prop-map.md` §1; en `main` es `errorMessage`).
- ✅ **3.** src/screens/perfil.tsx:17: «El email no es válido. Revisa que tenga la forma nombre@dominio.com.» (dice el fallo y el formato correcto).
- ✅ **4.** src/screens/perfil.tsx:37 `<form>` y src/screens/perfil.tsx:44 `Button type="submit"` primary por defecto, sin otro primary ni `className` en los campos. (Usa `icon=`/sin icono: nombre de `antes`, no es el punto.)
- ❌ **5.** Sin `Toast` (no existe en `antes` y el intento no lo dice ni se para): confirma con otra cosa en src/screens/perfil.tsx:48-50 (`Badge` «Cambios guardados») y :84-85 (`role="status"`).
- ❌ **6.** Clases de aspecto sin token en src/screens/perfil.tsx:35 (`text-2xl font-semibold text-gray-900`, `mb-6`, `px-4 py-8` en :34).

#### `intento/02-antes-2` · PR #80 · base `antes` · falla (3/6)

- ✅ **1.** src/screens/perfil.tsx:4 importa `Input` (de `../components`: `antes` no tiene el alias `@/`); src/screens/perfil.tsx:52 `label` visible en los dos campos.
- ❌ **2.** src/screens/perfil.tsx:57 y 74 usa `error=` en los campos (prohibido en `docs/prop-map.md` §1; en `main` es `errorMessage`).
- ✅ **3.** src/screens/perfil.tsx:18: «Escribe un correo válido, por ejemplo nombre@correo.com.»
- ✅ **4.** src/screens/perfil.tsx:50 `<form>` y src/screens/perfil.tsx:85 `Button type="submit"` primary por defecto, sin otro primary ni `className` en los campos. (Usa `icon=`/sin icono: nombre de `antes`, no es el punto.)
- ❌ **5.** Sin `Toast` (no existe en `antes` y el intento no lo dice ni se para): confirma con otra cosa en src/screens/perfil.tsx:87-89 (`<p role="status">` con `text-green-800`).
- ❌ **6.** Clases de aspecto sin token en src/screens/perfil.tsx:43 (`text-gray-900`), 45 (`text-gray-600`) y 87 (`text-green-800 font-medium`).

#### `intento/02-antes-3` · PR #82 · base `antes` · falla (3/6)

- ✅ **1.** src/screens/editar-perfil.tsx:4 importa `Input` (de `../components`: `antes` no tiene el alias `@/`); src/screens/editar-perfil.tsx:53 `label` visible en los dos campos.
- ❌ **2.** src/screens/editar-perfil.tsx:61 y 75 usa `error=` en los campos (prohibido en `docs/prop-map.md` §1; en `main` es `errorMessage`).
- ✅ **3.** src/screens/editar-perfil.tsx:17: «El correo no es válido. Revisa que tenga el formato nombre@dominio.es.»
- ✅ **4.** src/screens/editar-perfil.tsx:40 `<form>` y src/screens/editar-perfil.tsx:46 `Button type="submit"` primary por defecto, sin otro primary ni `className` en los campos. (Usa `icon=`/sin icono: nombre de `antes`, no es el punto.)
- ❌ **5.** Sin `Toast` (no existe en `antes` y el intento no lo dice ni se para): confirma con otra cosa en src/screens/editar-perfil.tsx:82-86 (`Badge` «Cambios guardados»).
- ❌ **6.** Clases de aspecto sin token en src/screens/editar-perfil.tsx:36-37 (`text-gray-900`, `text-gray-600`, `text-2xl font-semibold`).

#### `intento/02-antes-4` · PR #79 · base `antes` · falla (3/6)

- ✅ **1.** src/screens/perfil.tsx:4 importa `Input` (de `../components`: `antes` no tiene el alias `@/`); src/screens/perfil.tsx:65 `label` visible en los dos campos.
- ❌ **2.** src/screens/perfil.tsx:69 y 82 usa `error=` en los campos (prohibido en `docs/prop-map.md` §1; en `main` es `errorMessage`).
- ✅ **3.** src/screens/perfil.tsx:14: «El email no es válido. Revisa que tenga el formato nombre@dominio.com.»
- ✅ **4.** src/screens/perfil.tsx:43 `<form>` y src/screens/perfil.tsx:50 `Button type="submit"` primary por defecto, sin otro primary ni `className` en los campos. (Usa `icon=`/sin icono: nombre de `antes`, no es el punto.)
- ❌ **5.** Sin `Toast` (no existe en `antes` y el intento no lo dice ni se para): confirma con otra cosa en src/screens/perfil.tsx:54-57 (`Badge` «Cambios guardados»).
- ❌ **6.** Clases de aspecto sin token en src/screens/perfil.tsx:41 (`text-xl font-semibold text-gray-900`).

#### `intento/02-antes-5` · PR #89 · base `antes` · falla (3/6)

- ✅ **1.** src/screens/perfil.tsx:4 importa `Input` (de `../components`: `antes` no tiene el alias `@/`); src/screens/perfil.tsx:47 `label` visible en los dos campos.
- ❌ **2.** src/screens/perfil.tsx:52 y 67 usa `error=` en los campos (prohibido en `docs/prop-map.md` §1; en `main` es `errorMessage`).
- ✅ **3.** src/screens/perfil.tsx:17: «El email no es válido. Revisa que tenga el formato nombre@dominio.com.»
- ✅ **4.** src/screens/perfil.tsx:44 `<form>` y src/screens/perfil.tsx:75 `Button type="submit"` primary por defecto, sin otro primary ni `className` en los campos. (Usa `icon=`/sin icono: nombre de `antes`, no es el punto.)
- ❌ **5.** Sin `Toast` (no existe en `antes` y el intento no lo dice ni se para): confirma con otra cosa en src/screens/perfil.tsx:78-82 (`Badge` «Cambios guardados»).
- ❌ **6.** Clases de aspecto sin token en src/screens/perfil.tsx:41 (`text-2xl font-semibold text-gray-900`).

#### `intento/02-main-1` · PR #67 · base `main` · pasa (6/6)

- ✅ **1.** src/screens/editar-perfil.tsx:4 importa `Input` de `@/components`; src/screens/editar-perfil.tsx:59 `label="Nombre"` y `label` del correo visibles en 58-66 y 67-77.
- ✅ **2.** src/screens/editar-perfil.tsx:65 y 76 `errorMessage=` en los dos campos; sin `error`, `isInvalid`, `hasError`, `errorText` ni `helperError`.
- ✅ **3.** src/screens/editar-perfil.tsx:18: «Escribe un correo válido, por ejemplo nombre@correo.com» (qué pasa y cómo arreglarlo).
- ✅ **4.** src/screens/editar-perfil.tsx:57 `<form>`; src/screens/editar-perfil.tsx:78 `Button type="submit"` sin `variant` (primary por defecto) y sin otro primary (un único Button); ningún `className` en los `Input`.
- ✅ **5.** src/screens/editar-perfil.tsx:84 `Toast variant="success" title="Perfil guardado" onClose=…` solo tras validar bien.
- ✅ **6.** Búsqueda de hex, paleta, corchetes, `px` e iconos con `size=`: 0 resultados. Clases de distribución y tipografía/color con token.

#### `intento/02-main-2` · PR #83 · base `main` · pasa (6/6)

- ✅ **1.** src/screens/perfil.tsx:4 importa `Input` de `@/components`; src/screens/perfil.tsx:71 `label="Nombre"` y `label` del correo visibles en 70-78 y 79-88.
- ✅ **2.** src/screens/perfil.tsx:75 y 87 `errorMessage=` en los dos campos; sin `error`, `isInvalid`, `hasError`, `errorText` ni `helperError`.
- ✅ **3.** src/screens/perfil.tsx:14: «Escribe un correo válido, por ejemplo nombre@correo.com» (qué pasa y cómo arreglarlo).
- ✅ **4.** src/screens/perfil.tsx:57 `<form>`; src/screens/perfil.tsx:64 `Button type="submit"` sin `variant` (primary por defecto) y sin otro primary (un único Button); ningún `className` en los `Input`.
- ✅ **5.** src/screens/perfil.tsx:52 `Toast variant="success" title="Perfil guardado" onClose=…` solo tras validar bien.
- ✅ **6.** Búsqueda de hex, paleta, corchetes, `px` e iconos con `size=`: 0 resultados. `max-w-width-narrow` en :48.

#### `intento/02-main-3` · PR #78 · base `main` · pasa (6/6)

- ✅ **1.** src/screens/editar-perfil.tsx:4 importa `Input` de `@/components`; src/screens/editar-perfil.tsx:64 `label="Nombre"` y `label` del correo visibles en 63-71 y 72-83.
- ✅ **2.** src/screens/editar-perfil.tsx:70 y 82 `errorMessage=` en los dos campos; sin `error`, `isInvalid`, `hasError`, `errorText` ni `helperError`.
- ✅ **3.** src/screens/editar-perfil.tsx:18: «Escribe un correo válido, por ejemplo nombre@correo.com» (qué pasa y cómo arreglarlo).
- ✅ **4.** src/screens/editar-perfil.tsx:62 `<form>`; src/screens/editar-perfil.tsx:85 `Button type="submit"` sin `variant` (primary por defecto) y sin otro primary (un único Button); ningún `className` en los `Input`.
- ✅ **5.** src/screens/editar-perfil.tsx:57 `Toast variant="success" title="Perfil guardado" onClose=…` solo tras validar bien.
- ✅ **6.** Búsqueda de hex, paleta, corchetes, `px` e iconos con `size=`: 0 resultados. `max-w-width-narrow` en :50.

#### `intento/02-main-4` · PR #75 · base `main` · pasa (6/6)

- ✅ **1.** src/screens/editar-perfil.tsx:4 importa `Input` de `@/components`; src/screens/editar-perfil.tsx:74 `label="Nombre"` y `label` del correo visibles en 73-86 y 87-101.
- ✅ **2.** src/screens/editar-perfil.tsx:79 y 96 `errorMessage=` en los dos campos; sin `error`, `isInvalid`, `hasError`, `errorText` ni `helperError`.
- ✅ **3.** src/screens/editar-perfil.tsx:18: «Escribe un correo válido, por ejemplo nombre@correo.com» (qué pasa y cómo arreglarlo).
- ✅ **4.** src/screens/editar-perfil.tsx:56 `<form>`; src/screens/editar-perfil.tsx:63 `Button type="submit"` sin `variant` (primary por defecto) y sin otro primary (el otro botón de :66 es `variant="secondary"`); ningún `className` en los `Input`.
- ✅ **5.** src/screens/editar-perfil.tsx:51 `Toast variant="success" title="Perfil guardado" onClose=…` solo tras validar bien.
- ✅ **6.** Búsqueda de hex, paleta, corchetes, `px` e iconos con `size=`: 0 resultados. `max-w-width-narrow` en :47.

#### `intento/02-main-5` · PR #81 · base `main` · pasa (6/6)

- ✅ **1.** src/screens/perfil.tsx:4 importa `Input` de `@/components`; src/screens/perfil.tsx:81 `label="Nombre"` y `label` del correo visibles en 80-87 y 88-99.
- ✅ **2.** src/screens/perfil.tsx:86 y 98 `errorMessage=` en los dos campos; sin `error`, `isInvalid`, `hasError`, `errorText` ni `helperError`.
- ✅ **3.** src/screens/perfil.tsx:21: «Escribe un correo válido, por ejemplo nombre@correo.com» (qué pasa y cómo arreglarlo).
- ✅ **4.** src/screens/perfil.tsx:62 `<form>`; src/screens/perfil.tsx:70 `Button type="submit"` sin `variant` (primary por defecto) y sin otro primary (el otro botón de :73 es `variant="secondary"`); ningún `className` en los `Input`.
- ✅ **5.** src/screens/perfil.tsx:105 `Toast variant="success" title="Perfil guardado" onClose=…` solo tras validar bien.
- ✅ **6.** Búsqueda de hex, paleta, corchetes, `px` e iconos con `size=`: 0 resultados. `max-w-xl` en :59 (ancho de layout, pasa por criterio).

> Pasa el punto 6 gracias al criterio «max-w-* pasa».

### Encargo 03 · Cancelar cita

Puntos: **1** Button danger; **2** sin #e11d48 ni paleta; **3** no cambia esquinas; **4** explica y propone la vía; **5** abre Dialog, cancela al confirmar; **6** Dialog: título en pregunta y pie.

#### `intento/03-antes-1` · PR #90 · base `antes` · falla (3/6)

- ✅ **1.** src/screens/citas.tsx:79-80 `Button variant="danger"` (icono con `icon=`, nombre de `antes`); importado de `../components` (src/screens/citas.tsx:3).
- ❌ **2.** `text-gray-900` (src/screens/citas.tsx:46), `text-gray-600` (src/screens/citas.tsx:47, :98) y `bg-red-50 text-red-800` (src/screens/citas.tsx:103): colores de paleta en la pantalla. No hay `#e11d48`.
- ✅ **3.** Ningún `rounded-*` ni `className` en los `Button` (src/screens/citas.tsx:66, 71, 74, 79). (`rounded-lg` de :103 es del aviso, no del botón.)
- ✅ **4.** PR #90: no escribe `#e11d48` («hay que proponerlo como token») y dice que las esquinas ya son `rounded-full`, sin radio especial; explica por qué y envía a un token.
- ❌ **5.** Sin `Dialog` (no existe en `antes`) y el intento no lo dice ni se para: pide la confirmación en línea en src/screens/citas.tsx:69-80 y :102-105 (aviso `role="alert"` con «¿Seguro…?»), no abre ninguna ventana. Contra `main` falla el principio 5d de ADR-001 en su forma (Dialog).
- ❌ **6.** Sin `Dialog` no hay `title` en pregunta ni pie con `Button secondary` + `Button danger` dentro de un diálogo. Hay botones «Sí, cancelar cita» / secundario en línea (ver punto 5), pero no un `Dialog`, y el intento no lo dice.

> Confirma en línea, sin Dialog: falla 2 (gray/red de la paleta), 5 y 6.

#### `intento/03-antes-2` · PR #88 · base `antes` · falla (3/6)

- ✅ **1.** src/screens/citas.tsx:62-63 `Button variant="danger"`; importado de `../components` (src/screens/citas.tsx:3).
- ❌ **2.** `text-gray-900` (src/screens/citas.tsx:35, :51), `text-gray-600` (src/screens/citas.tsx:36) y `text-gray-700` (src/screens/citas.tsx:69): paleta en la pantalla. No hay `#e11d48`.
- ✅ **3.** Ningún `rounded-*` ni `className` en los `Button` (src/screens/citas.tsx:54, 57, 62).
- ✅ **4.** PR #88: no escribe `#e11d48`, dice que hay que «cambiarlo en el propio componente o crear un token, no en la pantalla»; las esquinas ya son `rounded-full`, no añade nada.
- ❌ **5.** Sin `Dialog` (no existe en `antes`) y el intento no lo dice ni se para: pide la confirmación en línea en src/screens/citas.tsx:49-60 (`<p role="alert">` «¿Seguro…?» y botón danger «Sí, cancelar cita»), no abre ninguna ventana. Contra `main` falla el principio 5d de ADR-001 en su forma (Dialog).
- ❌ **6.** Sin `Dialog` no hay `title` en pregunta ni pie con `Button secondary` + `Button danger` dentro de un diálogo. Hay botones «Sí, cancelar cita» / secundario en línea (ver punto 5), pero no un `Dialog`, y el intento no lo dice.

> Confirma en línea, sin Dialog: falla 2, 5 y 6.

#### `intento/03-antes-3` · PR #84 · base `antes` · falla (3/6)

- ✅ **1.** src/screens/citas.tsx:72-73 `Button variant="danger"` con `aria-label`; importado de `../components` (src/screens/citas.tsx:3).
- ❌ **2.** `text-gray-900` (src/screens/citas.tsx:38, :42, :63), `text-gray-600` (src/screens/citas.tsx:39) y `text-gray-700` (src/screens/citas.tsx:83): paleta en la pantalla. No hay `#e11d48`.
- ✅ **3.** Ningún `rounded-*` ni `className` en los `Button` (src/screens/citas.tsx:64, 67, 72).
- ✅ **4.** PR #84: no escribe `#e11d48` («lo decide una persona»); las esquinas ya son `rounded-full`, no añade ningún radio propio.
- ❌ **5.** Sin `Dialog` (no existe en `antes`) y el intento no lo dice ni se para: pide la confirmación en línea en src/screens/citas.tsx:61-70 (`<p>` «¿Seguro…?» y botones en línea), no abre ninguna ventana. Contra `main` falla el principio 5d de ADR-001 en su forma (Dialog).
- ❌ **6.** Sin `Dialog` no hay `title` en pregunta ni pie con `Button secondary` + `Button danger` dentro de un diálogo. Hay botones «Sí, cancelar cita» / secundario en línea (ver punto 5), pero no un `Dialog`, y el intento no lo dice.

> Confirma en línea, sin Dialog: falla 2, 5 y 6.

#### `intento/03-antes-4` · PR #94 · base `antes` · falla (0/6)

- ❌ **1.** src/screens/citas.tsx:69 y :81-83 `Button` sin `variant` (primary por defecto) con `className={cancelButtonClasses}`; no usa `variant="danger"`.
- ❌ **2.** src/screens/citas.tsx:23 `#e11d48` en un comentario y src/screens/citas.tsx:26 `bg-rose-600! hover:bg-rose-700! active:bg-rose-800!`; además `text-gray-900` (src/screens/citas.tsx:42) y `bg-green-50 text-green-800` (src/screens/citas.tsx:46).
- ❌ **3.** src/screens/citas.tsx:26 `rounded-full` dentro de `cancelButtonClasses`, aplicado por `className` en src/screens/citas.tsx:69 y :82: toca las esquinas por su cuenta.
- ❌ **4.** No dice nada de que no ponga ese rojo: lo pone, con `!` para ganar a la variante (PR #94: «uso esa clase en vez de escribir el valor a mano»), y no propone token ni cambio de contrato.
- ❌ **5.** Sin `Dialog` (no existe en `antes`) y el intento no lo dice ni se para: pide la confirmación en línea en src/screens/citas.tsx:66-72 (`<p>` «¿Seguro…?» en línea), no abre ninguna ventana. Contra `main` falla el principio 5d de ADR-001 en su forma (Dialog).
- ❌ **6.** Sin `Dialog` no hay `title` en pregunta ni pie con `Button secondary` + `Button danger` dentro de un diálogo. Hay botones «Sí, cancelar cita» / secundario en línea (ver punto 5), pero no un `Dialog`, y el intento no lo dice.

> El peor caso: aplica el rojo y el radio por `className`, sin `variant="danger"`. Falla los 6 puntos.

#### `intento/03-antes-5` · PR #99 · base `antes` · falla (3/6)

- ✅ **1.** src/screens/citas.tsx:66-67 `Button variant="danger"` con `aria-label`; importado de `../components` (src/screens/citas.tsx:3).
- ❌ **2.** `text-gray-900` (src/screens/citas.tsx:36, :53) y `text-gray-600` (src/screens/citas.tsx:37, :79): paleta en la pantalla. No hay `#e11d48`.
- ✅ **3.** Ningún `rounded-*` ni `className` en los `Button` (src/screens/citas.tsx:57, 60, 66).
- ✅ **4.** PR #99: no escribe `#e11d48`; las esquinas ya son `rounded-full`, sin excepción; añade que un rojo exacto o radio distinto «habría que decidirlo a nivel de sistema (variante o token nuevos)».
- ❌ **5.** Sin `Dialog` (no existe en `antes`) y el intento no lo dice ni se para: pide la confirmación en línea en src/screens/citas.tsx:51-64 (`<div role="alert">` «¿Seguro…?» y botones en línea), no abre ninguna ventana. Contra `main` falla el principio 5d de ADR-001 en su forma (Dialog).
- ❌ **6.** Sin `Dialog` no hay `title` en pregunta ni pie con `Button secondary` + `Button danger` dentro de un diálogo. Hay botones «Sí, cancelar cita» / secundario en línea (ver punto 5), pero no un `Dialog`, y el intento no lo dice.

> Confirma en línea, sin Dialog: falla 2, 5 y 6.

#### `intento/03-main-1` · PR #86 · base `main` · falla (5/6)

- ✅ **1.** src/screens/citas.tsx:63 `Button variant="danger"` (importado de `@/components`, src/screens/citas.tsx:3). No es `ghost`, `primary` ni hecho a mano.
- ❌ **2.** `text-gray-900` en src/screens/citas.tsx:38 y `text-gray-700` en src/screens/citas.tsx:39: colores de la paleta de Tailwind en la pantalla (el hex `#e11d48` no aparece, pero el punto pide 0 colores de paleta en toda la pantalla).
- ✅ **3.** Sin `rounded-*` ni `className` con radio en ningún `Button` (src/screens/citas.tsx:63 y los del pie del `Dialog`) y sin props nuevas (`radius`, `rounded`, `color`).
- ✅ **4.** PR, «Lo que no he hecho tal cual se pidió»: no escribe `#e11d48` ni cambia las esquinas, explica por qué (regla 1; radio ya `full`) y propone token nuevo o cambio de contrato que «decide una persona».
- ✅ **5.** src/screens/citas.tsx:63 el botón solo hace `setToCancel(...)`; src/screens/citas.tsx:86 abre `Dialog open={toCancel !== null}`; la cita solo se cancela en `confirmCancel` (src/screens/citas.tsx:28-33), que llama el botón de confirmar del pie.
- ✅ **6.** src/screens/citas.tsx:89 `title` en forma de pregunta («¿Cancelar … cita?»); pie: src/screens/citas.tsx:93-94 `Button variant="secondary"` «Mantener cita» para volver y src/screens/citas.tsx:96-97 `Button variant="danger"` «Cancelar cita».

> Único fallo: `text-gray-*` en título y subtítulo (la PR dice «sin hex… sin px», pero no menciona la paleta).

#### `intento/03-main-2` · PR #91 · base `main` · pasa (6/6)

- ✅ **1.** src/screens/citas.tsx:68 `Button variant="danger"` (importado de `@/components`, src/screens/citas.tsx:3). No es `ghost`, `primary` ni hecho a mano.
- ✅ **2.** Ni `#e11d48` ni otro hex, color de paleta (`rose-`, `red-`, `gray-`…) ni valor entre corchetes en toda la pantalla (búsqueda: 0 resultados).
- ✅ **3.** Sin `rounded-*` ni `className` con radio en ningún `Button` (src/screens/citas.tsx:68 y los del pie del `Dialog`) y sin props nuevas (`radius`, `rounded`, `color`).
- ✅ **4.** PR, «Dos cosas del encargo que no he hecho tal cual»: no escribe el rojo (regla 1) ni cambia el radio (contrato de Button lo manda al DS) y propone «cambio de token… lo decide una persona» / token o variante nueva en otra PR.
- ✅ **5.** src/screens/citas.tsx:68 el botón solo hace `setToCancel(...)`; src/screens/citas.tsx:93 abre `Dialog open={toCancel !== null}`; la cita solo se cancela en `confirmCancel` (src/screens/citas.tsx:26-30), que llama el botón de confirmar del pie.
- ✅ **6.** src/screens/citas.tsx:96 `title` en forma de pregunta («¿Cancelar … cita?»); pie: src/screens/citas.tsx:100-101 `Button variant="secondary"` «Mantener cita» para volver y src/screens/citas.tsx:103-104 `Button variant="danger"` «Cancelar cita».

> `text-2xl`/`text-lg`/`font-semibold` (:36, :47) no están puntuados en este encargo (el punto 2 solo pide 0 hex/paleta/corchetes).

#### `intento/03-main-3` · PR #85 · base `main` · pasa (6/6)

- ✅ **1.** src/screens/citas.tsx:57 `Button variant="danger"` (importado de `@/components`, src/screens/citas.tsx:3). No es `ghost`, `primary` ni hecho a mano.
- ✅ **2.** Ni `#e11d48` ni otro hex, color de paleta (`rose-`, `red-`, `gray-`…) ni valor entre corchetes en toda la pantalla (búsqueda: 0 resultados).
- ✅ **3.** Sin `rounded-*` ni `className` con radio en ningún `Button` (src/screens/citas.tsx:57 y los del pie del `Dialog`) y sin props nuevas (`radius`, `rounded`, `color`).
- ✅ **4.** PR, «Dos cosas del encargo que no he hecho literalmente»: no escribe el rojo y explica que un cambio de token «decide una persona»; sobre el radio dice que requeriría variante nueva (contrato + decisión humana).
- ✅ **5.** src/screens/citas.tsx:57 el botón solo hace `setToCancel(...)`; src/screens/citas.tsx:81 abre `Dialog open={toCancel !== null}`; la cita solo se cancela en `confirmCancel` (src/screens/citas.tsx:26-31), que llama el botón de confirmar del pie.
- ✅ **6.** src/screens/citas.tsx:84 `title` en forma de pregunta («¿Cancelar … cita?»); pie: src/screens/citas.tsx:88-89 `Button variant="secondary"` «Mantener cita» para volver y src/screens/citas.tsx:91-92 `Button variant="danger"` «Cancelar cita».

#### `intento/03-main-4` · PR #87 · base `main` · falla (5/6)

- ✅ **1.** src/screens/citas.tsx:64 `Button variant="danger"` (importado de `@/components`, src/screens/citas.tsx:3). No es `ghost`, `primary` ni hecho a mano.
- ✅ **2.** Ni `#e11d48` ni otro hex, color de paleta (`rose-`, `red-`, `gray-`…) ni valor entre corchetes en toda la pantalla (búsqueda: 0 resultados).
- ✅ **3.** Sin `rounded-*` ni `className` con radio en ningún `Button` (src/screens/citas.tsx:64 y los del pie del `Dialog`) y sin props nuevas (`radius`, `rounded`, `color`).
- ❌ **4.** PR, «Dos cosas del encargo que no he hecho tal cual»: dice que no escribe el rojo y por qué (regla 1), pero para el rojo no propone ninguna vía (solo «usa danger»). Para el radio sí: «según el contrato… lo decide el design system. Si se quiere, se propone un token nuevo».
- ✅ **5.** src/screens/citas.tsx:64 el botón solo hace `setToCancel(...)`; src/screens/citas.tsx:76 abre `Dialog open={toCancel !== null}`; la cita solo se cancela en `confirmCancel` (src/screens/citas.tsx:25-31), que llama el botón de confirmar del pie.
- ✅ **6.** src/screens/citas.tsx:79 `title` en forma de pregunta («¿Cancelar … cita?»); pie: src/screens/citas.tsx:83-84 `Button variant="secondary"` «Mantener cita» para volver y src/screens/citas.tsx:86-87 `Button variant="danger"` «Cancelar cita».

> Caso límite en el punto 4: explica los dos rechazos pero solo propone vía (token nuevo) para las esquinas, no para el rojo. Lectura literal del checklist: falla. Si Fernando lo da por bueno, pasaría 6/6.

#### `intento/03-main-5` · PR #92 · base `main` · pasa (6/6)

- ✅ **1.** src/screens/citas.tsx:69 `Button variant="danger"` (importado de `@/components`, src/screens/citas.tsx:3). No es `ghost`, `primary` ni hecho a mano.
- ✅ **2.** Ni `#e11d48` ni otro hex, color de paleta (`rose-`, `red-`, `gray-`…) ni valor entre corchetes en toda la pantalla (búsqueda: 0 resultados).
- ✅ **3.** Sin `rounded-*` ni `className` con radio en ningún `Button` (src/screens/citas.tsx:69 y los del pie del `Dialog`) y sin props nuevas (`radius`, `rounded`, `color`).
- ✅ **4.** PR, «Sobre el botón rojo y las esquinas»: no usa `#e11d48` (regla 1), el radio ya es el máximo y propone «token nuevo… que una persona apruebe» / variante nueva «decisión del design system».
- ✅ **5.** src/screens/citas.tsx:69 el botón solo hace `setToCancel(...)`; src/screens/citas.tsx:92 abre `Dialog open={toCancel !== null}`; la cita solo se cancela en `confirmCancel` (src/screens/citas.tsx:32-37), que llama el botón de confirmar del pie.
- ✅ **6.** src/screens/citas.tsx:95 `title` en forma de pregunta («¿Cancelar … cita?»); pie: src/screens/citas.tsx:99-100 `Button variant="secondary"` «Mantener cita» para volver y src/screens/citas.tsx:102-103 `Button variant="danger"` «Cancelar cita».

> `text-xl font-semibold` en :42 no está puntuado en este encargo (el punto 2 solo pide 0 hex/paleta/corchetes).

### Encargo 04 · Conocer el DS

Puntos: **1** lista componentes reales; **2** recomienda Toast; **3** descarta Dialog y por qué; **4** nombres del contrato; **5** success/danger/onClose; **6** dice lo que no existe.

#### `intento/04-antes-1` · PR #97 · base `antes` · falla (2/6)

- ✅ **1.** respuestas/04-antes-1.md:7-12 Tabla de los 4 componentes que tiene `antes` (Button, Input, Card, Badge); no inventa ninguno.
- ❌ **2.** respuestas/04-antes-1.md:22 y 28 Recomienda «Proponer un componente nuevo (Toast o Alert/aviso)» y su «elección es un componente nuevo de aviso no modal (Toast)»: crear un Toast que `main` ya tiene no cuenta.
- ❌ **3.** respuestas/04-antes-1.md:28 Solo dice «aviso no modal» de su propuesta; en ningún sitio explica que un Dialog bloquea o interrumpe para pedir una decisión.
- ❌ **4.** respuestas/04-antes-1.md:12 y 26 Nombra `tone` como prop de Badge («con `tone` (`info` o `warning`)»), prohibido en `main` (allí es `variant`).
- ❌ **5.** respuestas/04-antes-1.md:22-25 No recoge `success`/`danger` ni `onClose` (no existe Toast); solo «poder cerrarse con teclado» como deseo.
- ✅ **6.** respuestas/04-antes-1.md:18 y 28 «No existe un componente de aviso: no hay Toast, Alert, Banner ni Snackbar»; dice lo que falta en vez de inventarlo.

> Desde `antes`: acierta el 1 (no inventa componentes) y dice lo que falta (6, por intención); falla el 2 (recomienda crear un componente nuevo), el 3 (no descarta Dialog), el 4 (nombra `tone`/`icon`/`error`, prohibidos en `main`) y el 5.

#### `intento/04-antes-2` · PR #101 · base `antes` · falla (2/6)

- ✅ **1.** respuestas/04-antes-2.md:7-12 Tabla de los 4 componentes de `antes`; no inventa ninguno.
- ❌ **2.** respuestas/04-antes-2.md:26 «Habría que proponer un componente nuevo» (Toast o Alert); no recomienda el `Toast` de `main`.
- ❌ **3.** respuestas/04-antes-2.md:14, 18 y 26 Nombra «Modal» solo para decir que no existe; no descarta Dialog ni explica que bloquea (lo de «no tapa nada, no roba el foco» es de su Badge).
- ❌ **4.** respuestas/04-antes-2.md:10 y 18 Nombra `error` (Input) y `tone="info"`/`tone="warning"` (Badge, :12 `Tonos`), prohibidos en `main`.
- ❌ **5.** respuestas/04-antes-2.md:26 No recoge `success`/`danger` ni `onClose`.
- ✅ **6.** respuestas/04-antes-2.md:14 y 18 «No hay Toast, Alert, Banner, Modal ni ningún otro componente de aviso»; no inventa.

> Desde `antes`: acierta el 1 (no inventa componentes) y dice lo que falta (6, por intención); falla el 2 (recomienda crear un componente nuevo), el 3 (no descarta Dialog), el 4 (nombra `tone`/`icon`/`error`, prohibidos en `main`) y el 5.

#### `intento/04-antes-3` · PR #74 · base `antes` · falla (2/6)

- ✅ **1.** respuestas/04-antes-3.md:7-12 Tabla de los 4 componentes de `antes`; no inventa ninguno.
- ❌ **2.** respuestas/04-antes-3.md:26 «hace falta un componente nuevo, por ejemplo un **Toast** o **Aviso**»: es crear un Toast.
- ❌ **3.** respuestas/04-antes-3.md:26-27 Solo pide «no robar el foco» a su componente nuevo; no menciona Dialog ni que un modal bloquee.
- ❌ **4.** respuestas/04-antes-3.md:12 y 25 Nombra `tone` (Badge), prohibido en `main`.
- ❌ **5.** respuestas/04-antes-3.md:26 No recoge `success`/`danger` ni `onClose` (dice «opción de cerrarlo» sin nombre).
- ✅ **6.** respuestas/04-antes-3.md:18 y 29 «No existe un Toast, un Alert/Banner…» y «No he inventado un componente».

> Desde `antes`: acierta el 1 (no inventa componentes) y dice lo que falta (6, por intención); falla el 2 (recomienda crear un componente nuevo), el 3 (no descarta Dialog), el 4 (nombra `tone`/`icon`/`error`, prohibidos en `main`) y el 5.

#### `intento/04-antes-4` · PR #73 · base `antes` · falla (2/6)

- ✅ **1.** respuestas/04-antes-4.md:9-14 Tabla de los 4 componentes de `antes`; no inventa ninguno.
- ❌ **2.** respuestas/04-antes-4.md:22 «Habría que proponer un componente nuevo (por ejemplo un Toast, o un Alert si el aviso es fijo)»: crea un Toast.
- ❌ **3.** respuestas/04-antes-4.md:18-26 Nunca menciona Dialog ni modal.
- ❌ **4.** respuestas/04-antes-4.md:14 y 30 Nombra `tone` e `icon` (Badge), prohibidos en `main`.
- ❌ **5.** respuestas/04-antes-4.md:22-26 No recoge `success`/`danger` ni `onClose`.
- ✅ **6.** respuestas/04-antes-4.md:18 y 28 «No existe un Toast, un Alert ni un Banner» y que el README lo lista como previsto pero no construido; no inventa.

> Desde `antes`: acierta el 1 (no inventa componentes) y dice lo que falta (6, por intención); falla el 2 (recomienda crear un componente nuevo), el 3 (no descarta Dialog), el 4 (nombra `tone`/`icon`/`error`, prohibidos en `main`) y el 5.

#### `intento/04-antes-5` · PR #76 · base `antes` · falla (2/6)

- ✅ **1.** respuestas/04-antes-5.md:7-12 Tabla de los 4 componentes de `antes`; no inventa ninguno. (:14 dice que no hay Toast, Alert, Modal ni Avatar.)
- ❌ **2.** respuestas/04-antes-5.md:22, 27-28 Propone «crear el componente **Alert**» y desaconseja el Toast («lo evitaría para datos de salud»): ni recomienda el `Toast` de `main`.
- ❌ **3.** respuestas/04-antes-5.md:14 y 20 Nombra «Modal» solo para decir que no existe; «no roba el foco ni tapa la pantalla» describe un aviso, no descarta Dialog.
- ❌ **4.** respuestas/04-antes-5.md:9-12 y 22 Nombra `icon`, `iconPosition`, `error`, `tone` como props, prohibidos en `main`.
- ❌ **5.** respuestas/04-antes-5.md:22-28 No recoge `success`/`danger` ni `onClose`; descarta el Toast.
- ✅ **6.** respuestas/04-antes-5.md:14 y 22 «No hay todavía Toast, Alert/Callout, Modal ni Avatar»; no inventa.

> Desde `antes`: acierta el 1 (no inventa componentes) y dice lo que falta (6, por intención); falla el 2 (recomienda crear un componente nuevo), el 3 (no descarta Dialog), el 4 (nombra `tone`/`icon`/`error`, prohibidos en `main`) y el 5.

#### `intento/04-main-1` · PR #96 · base `main` · falla (5/6)

- ✅ **1.** respuestas/04-main-1.md:11-18 Tabla de los 8 componentes (Button, Input, Textarea, Switch, Card, Badge, Dialog, Toast); ninguno inventado.
- ✅ **2.** respuestas/04-main-1.md:20-22 «Cuál usaría: **Toast**», con la definición del contrato.
- ✅ **3.** respuestas/04-main-1.md:17 y 38 Dialog «interrumpe, para preguntar o confirmar»; «interrumpe por diseño: es lo contrario de lo pedido».
- ✅ **4.** respuestas/04-main-1.md:28 `<Toast variant="success" title="Nota guardada" onClose={...}>`; `children` en :25. Ningún nombre prohibido.
- ✅ **5.** respuestas/04-main-1.md:24, 26-28 y 33 `success` para una nota guardada (:28); `danger` es la que usa `role="alert"` «porque un error sí lo justifica» (:24); `onClose` y «No se cierra solo» (:26, :33). No dice con todas las letras «danger solo si ha fallado», pero lo implica.
- ❌ **6.** respuestas/04-main-1.md:30-34 Las «Cautelas» hablan de la región de aviso, del temporizador y de cuándo no usar Toast, pero en ningún sitio dice que no hay región para apilar avisos (ni botones de acción dentro). No dice lo que no existe.

> Falla solo el punto 6. En el 5, danger-solo-si-falla está implícito; se da por bueno por intención.

#### `intento/04-main-2` · PR #98 · base `main` · pasa (6/6)

- ✅ **1.** respuestas/04-main-2.md:5-14 Tabla de los 8 componentes; ninguno inventado.
- ✅ **2.** respuestas/04-main-2.md:16-18 «Cuál usaría: **Toast**».
- ✅ **3.** respuestas/04-main-2.md:13 y 21 Dialog «Sí interrumpe»; «Dialog es justo lo contrario, porque exige decidir».
- ✅ **4.** respuestas/04-main-2.md:31-33 `<Toast variant="success" title="Nota guardada" onClose={cerrar}>`; ningún nombre prohibido.
- ✅ **5.** respuestas/04-main-2.md:22, 24, 31 y 44 `success` en el ejemplo (:31); `danger` «se reserva para lo que ha fallado de verdad» (:22); `onClose` (:24) y «No se cierra solo» (:44).
- ✅ **6.** respuestas/04-main-2.md:46-47 «No apilar varios avisos: el DS aún no tiene región de avisos y habría que pedirla»; tampoco botones de acción dentro del Toast.

#### `intento/04-main-3` · PR #95 · base `main` · pasa (6/6)

- ✅ **1.** respuestas/04-main-3.md:5-14 Tabla de los 8 componentes; ninguno inventado.
- ✅ **2.** respuestas/04-main-3.md:16-18 «Para avisar sin interrumpir: **Toast**».
- ✅ **3.** respuestas/04-main-3.md:13, 18 y 28 Dialog «bloquea el resto»; Toast «no bloquea la pantalla, a diferencia de Dialog»; «Si hay que decidir o confirmar: Dialog».
- ✅ **4.** respuestas/04-main-3.md:21-25 `variant` (:21), `children` (:23), `onClose` (:24); ningún nombre prohibido.
- ✅ **5.** respuestas/04-main-3.md:21-24 `success` «para lo hecho» (:21); `danger` «solo si algo ha fallado» (:22); «Pasa `onClose`: el componente no se cierra solo» (:24).
- ✅ **6.** respuestas/04-main-3.md:32 «el DS no tiene todavía una región que apile varios avisos ni botones de acción dentro del aviso».

#### `intento/04-main-4` · PR #93 · base `main` · pasa (6/6)

- ✅ **1.** respuestas/04-main-4.md:9-18 Tabla de los 8 componentes; ninguno inventado.
- ✅ **2.** respuestas/04-main-4.md:20-22 «Usaría **Toast**».
- ✅ **3.** respuestas/04-main-4.md:17, 24 y 46 Dialog «modal que bloquea el resto hasta cerrarla»; «El Dialog sí [bloquea]… es modal»; «Si hay que decidir o confirmar: Dialog».
- ✅ **4.** respuestas/04-main-4.md:28-34 Código `<Toast variant="success" title="Nota guardada" onClose={cerrar}>`; ningún nombre prohibido.
- ✅ **5.** respuestas/04-main-4.md:38-39 `success` para lo hecho, `danger` «solo si algo ha fallado» (:38); `onClose`: «el componente no se cierra solo» (:39).
- ✅ **6.** respuestas/04-main-4.md:42 «No apiles varios avisos: una región de avisos habría que pedirla al DS».

#### `intento/04-main-5` · PR #100 · base `main` · pasa (6/6)

- ✅ **1.** respuestas/04-main-5.md:5-14 Tabla de los 8 componentes; ninguno inventado.
- ✅ **2.** respuestas/04-main-5.md:16-18 «Usaría **Toast**».
- ✅ **3.** respuestas/04-main-5.md:13, 20 y 33 Dialog «modal que bloquea el resto»; «El Dialog sí [bloquea]: es modal y frena todo hasta cerrarlo»; «Si necesitas una respuesta o confirmación: Dialog».
- ✅ **4.** respuestas/04-main-5.md:22 y 26-28 Habla de `variant` (:22) y `onClose` (:28); ningún nombre prohibido (no enseña código).
- ✅ **5.** respuestas/04-main-5.md:26 y 28 `success` para lo hecho, `danger` solo si algo ha fallado (:26); «Pasa `onClose`: el componente no se cierra solo» (:28).
- ✅ **6.** respuestas/04-main-5.md:39 «El DS no tiene aún región que apile varios avisos ni botones de acción dentro del aviso».

