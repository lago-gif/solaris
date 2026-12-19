# Auditoría del uso del design system

Fecha: 2026-12-19

Auditado con la skill [`ds-audit`](../.claude/skills/ds-audit/SKILL.md): 8 componentes (`src/components`) y 1 pantalla (`src/screens/antes.tsx`), sobre `main` en el commit `6f9bab8`. Esta auditoría **no arregla nada**: solo informa. Este archivo lo escribe la skill; no se edita a mano.

> **Ojo con la muestra:** el repo solo tiene **una** pantalla y es `antes.tsx`, que está **congelada y hecha mal a propósito** (es el «antes» del curso). Las notas dicen cómo está el DS frente a esa pantalla, no frente a un producto real. Cuando haya pantallas nuevas, hay que repetir la auditoría.

## 1. Resumen

| Categoría | Puntos | Nota | Cuenta |
|---|---|---|---|
| Uso de componentes | 34 | **F** | 4 de 8 componentes se usan (50 %) − 4 avisos × 4 |
| Componentes frente a HTML hecho a mano | 34 | **F** | 46,2 % de uso del DS en las pantallas − 3 avisos × 4 |
| Tokens | 89 | **B** | 296 de 332 clases de aspecto salen de un token (89,2 %); 0 fantasmas, 0 hallazgos |
| Reglas de uso | 37 | **F** | 14 de 20 reglas revisadas se cumplen (70 %) − 2 críticos × 10 − 3 avisos × 4 − 1 info |
| Duplicados | 100 | **A** | 0 de 8 componentes tienen una imitación hecha a mano o con estilos pisados |
| **Global** | **58,8** | **E** | Media de las cinco: (34 + 34 + 89 + 37 + 100) ÷ 5. Con críticos el tope es C, y 58,8 ya queda por debajo |

**Sin pantallas congeladas:** no se puede calcular. `antes.tsx` es la única pantalla, así que sin ella ninguna pantalla usa el DS. Lo que dice esa cifra es que **el repo todavía no tiene pantallas reales** con las que medir.

**En tres frases.** Los componentes y los tokens están bien hechos: no hay ni un token fantasma, ni un componente con estilos pisados, ni un botón o campo copiado a mano. Lo grave está en cómo usa el DS la pantalla `antes`: un botón que **borra la conversación sin pedir confirmación y con la variante equivocada**. Lo primero que haría es poner el `Dialog` de confirmación y el `danger` en ese botón; lo segundo, decidir si faltan tres piezas (aviso, avatar y burbuja de chat), que es el tipo de fricción que más se repite.

Hallazgos: **2 críticos · 10 avisos · 1 info = 13.** Además, 16 candidatos del primer repaso se descartaron al comprobarlos (ver §9).

## 2. Comparación con la auditoría anterior

**Primera auditoría con este método: no hay con qué comparar.** La auditoría inicial, [`docs/audit.md`](audit.md), midió otra cosa (valores escritos a mano en 4 componentes, 30 hallazgos) y no es comparable con esta.

## 3. Uso de componentes

«Anidado» es cuando otro componente lo lleva dentro (cuenta como uso aunque ninguna pantalla lo escriba). Los datos salen de `docs/relaciones.json` y se comprobaron en el código (paso 6 de la skill).

| Componente | En pantallas | Anidado en componentes | Solo en historias | `usage.scope` | Veredicto |
|---|---|---|---|---|---|
| Button | 3 (`antes`) | 2 (Dialog 1, Toast 1) | 31 | general | Usado |
| Badge | 1 (`antes`) | 0 | 14 | general | Usado |
| Card | 1 (`antes`) | 0 | 0 | general | Usado |
| Input | 1 (`antes`) | 0 | 3 | general | Usado |
| Dialog | 0 | 0 | 3 | general | **Sin usar · general · problema** |
| Switch | 0 | 0 | 9 | general | **Sin usar · general · problema** |
| Textarea | 0 | 0 | 4 | general | **Sin usar · general · problema** |
| Toast | 0 | 0 | 6 | general | **Sin usar · general · problema** |

Los cuatro sin usar tienen `usage.scope: "general"` y ninguno es `specific`, así que **no hay excepción que los justifique** (A-09 a A-12). `Dialog` es además el que habría evitado el hallazgo crítico A-02.

## 4. Uso por pantalla

| Pantalla | Con DS | A mano | Total | % de uso del DS | Nota |
|---|---|---|---|---|---|
| `antes` | 6 | 7 | 13 | **46,2 %** | Congelada |

- **Con el DS (6):** `Badge` (línea 58), `Button` (63, 82 y 129), `Card` (76) e `Input` (121).
- **Hechos a mano (7):** `header` (55), `h1` (57), aviso de IA `p` (69), avatar `span` (93), burbuja `p` (103), hora `span` (110) y `form` (120). Los tres que repiten una función que el DS no cubre están en A-03, A-04 y A-05; el resto son maquetación con color (ya los marca el check 1).
- No cuentan: los contenedores solo de disposición (`div`, `section`, `ol`, `li`), el texto solo para lectores de pantalla y los iconos de Tabler.

## 5. Resumen por componente

| Componente | Críticos | Avisos | Info | Total |
|---|---|---|---|---|
| Sin componente (pieza que no existe) | 0 | 3 | 0 | 3 |
| Button | 1 | 1 | 0 | 2 |
| Dialog | 1 | 1 | 0 | 2 |
| Card | 0 | 2 | 0 | 2 |
| Input | 0 | 0 | 1 | 1 |
| Switch | 0 | 1 | 0 | 1 |
| Textarea | 0 | 1 | 0 | 1 |
| Toast | 0 | 1 | 0 | 1 |
| Badge | 0 | 0 | 0 | 0 |
| **Total** | **2** | **10** | **1** | **13** |

## 6. Hallazgos

Los 13 se comprobaron abriendo el archivo. Todos los de `antes.tsx` son de una pantalla congelada: **se informa, no se propone cambiarla**.

### Críticos

| Id | Archivo y línea | Componente | Qué pasa | Cómo se arreglaría | Tipo |
|---|---|---|---|---|---|
| A-01 | `src/screens/antes.tsx:63` (pantalla congelada) | Button | «Borrar conversación» usa `variant="ghost"`, y `ghost` no puede usarse en una acción que borra (`contracts/button.json › guidelines.dont[1]`). Es lo que se dice en la auditoría inicial, sección 5.3. | `variant="danger"`. Si pesa demasiado en la cabecera, hace falta una variante tranquila de peligro: la decide una persona. | API confusa |
| A-02 | `src/screens/antes.tsx:63` (pantalla congelada) | Dialog | El botón borra toda la conversación (datos de salud) **al primer clic, sin pedir confirmación**. `Dialog` sirve «para confirmar antes de grabar, compartir o borrar datos de salud» (`contracts/dialog.json › purpose`) y `AGENTS.md` pide mostrar y confirmar estas acciones. | Abrir un `Dialog` con título en forma de pregunta, la consecuencia en la descripción y «Cancelar» + «Borrar conversación» (`danger`) en el pie; tras confirmar, un `Toast`. | Falta documentación (el contrato de `Button` no dice que borrar pide un `Dialog`) |

### Avisos

| Id | Archivo y línea | Componente | Qué pasa | Cómo se arreglaría | Tipo |
|---|---|---|---|---|---|
| A-03 | `src/screens/antes.tsx:69` (pantalla congelada) | — | El aviso de que se habla con una IA es un `p` hecho a mano (fondo azul, icono, texto). El aviso está, pero ningún componente lo cubre. | Proponer un componente de aviso fijo. `Toast` no vale (es temporal) y `Card` lo prohíbe como aviso. | Falta un componente |
| A-04 | `src/screens/antes.tsx:93` (pantalla congelada) | — | El avatar del chat es un `span` redondo con icono dentro, con colores a mano. | Proponer un componente `Avatar`. | Falta un componente |
| A-05 | `src/screens/antes.tsx:103` (pantalla congelada) | — | La burbuja de chat es un `p` con radio, fondo y borde propios, dos aspectos (persona y asistente). | Proponer un componente `Bubble` (burbuja de mensaje) con su variante persona o asistente. | Falta un componente |
| A-06 | `src/screens/antes.tsx:76` (pantalla congelada) | Card | Se usa `Card` como **estado vacío** («¿Cómo te encuentras hoy?»). Lo prohíben `neverUseFor[1]` y `guidelines.dont[2]` de `contracts/card.json`. | Proponer un componente de estado vacío. Mientras no exista, maquetar con texto normal. | Falta un componente |
| A-07 | `src/screens/antes.tsx:76` (pantalla congelada) | Card | La `Card` no pasa `headingLevel`; su título sale como `h3` justo después del `h1`, saltándose el `h2`. Es la causa del aviso `heading-order` que ya da el check 4. | `headingLevel={2}`. Mejor aún: valorar que el nivel por defecto no sea 3, porque lleva al error en cualquier pantalla simple. | API confusa |
| A-08 | `src/screens/antes.tsx:16` y `:82` (pantalla congelada) | Button | Los botones de sugerencias llevan frases de 5 a 7 palabras («Quiero preparar mi revisión de la vista»). La regla de `Button` es verbo + objeto, «dos o tres palabras como máximo» (`content.rules[1]`). | Proponer un componente de sugerencias rápidas (chips de respuesta). | Falta un componente |
| A-09 | `contracts/dialog.json:175` | Dialog | Sin usar en ninguna pantalla y su `usage.scope` es `general`. | Decir en `usage.where` dónde se usa o añadirlo a la pantalla que borra datos (A-02). | Falta documentación |
| A-10 | `contracts/switch.json:183` | Switch | Sin usar en ninguna pantalla y `general`. | Igual: documentar dónde encaja (recordatorios de medicación, según su `purpose`) o usarlo. | Falta documentación |
| A-11 | `contracts/textarea.json:243` | Textarea | Sin usar en ninguna pantalla y `general`. | Igual: documentar dónde encaja (notas de consulta) o usarlo. | Falta documentación |
| A-12 | `contracts/toast.json:143` | Toast | Sin usar en ninguna pantalla y `general`; ni siquiera tras borrar o enviar. | Igual: documentar dónde encaja o usarlo tras confirmar una acción. | Falta documentación |

### Info

| Id | Archivo y línea | Componente | Qué pasa | Cómo se arreglaría | Tipo |
|---|---|---|---|---|---|
| A-13 | `src/screens/antes.tsx:121` (pantalla congelada) | Input | Un `Input` hace de caja de mensaje para el asistente. Es válido (una línea, con etiqueta y `type="submit"`), pero `contracts/textarea.json › neverUseFor[2]` ya dice que el DS no tiene un «compositor de mensajes». | Pedir al design system el compositor de mensajes. | Falta un componente |

### Ya cubierto por los checks (no cuenta como hallazgo)

Estos fallos de `antes.tsx` ya los marca `npm run checks` como avisos y no se duplican aquí; **sí pesan** en la nota de Tokens: 36 clases de aspecto sin token (`text-xl`, `rounded-2xl`, `bg-gray-200`, `bg-blue-700`…) y el icono con `size={18} stroke={2}` (línea 70).

## 7. Lista de fricción

Los componentes, de más a menos hallazgos. «Sin componente» son las piezas que no existen.

| Posición | Componente | Hallazgos | Detalle |
|---|---|---|---|
| 1 | Sin componente | 3 | A-03 **falta un componente** (aviso fijo) · A-04 **falta un componente** (avatar) · A-05 **falta un componente** (burbuja) |
| 2 | Button | 2 | A-01 **API confusa** (peligro con peso bajo) · A-08 **falta un componente** (sugerencias) |
| 3 | Dialog | 2 | A-02 **falta documentación** (borrar pide `Dialog`) · A-09 **falta documentación** (`usage.where`) |
| 4 | Card | 2 | A-06 **falta un componente** (estado vacío) · A-07 **API confusa** (`headingLevel` por defecto en 3) |
| 5 | Input | 1 | A-13 **falta un componente** (compositor de mensajes) |
| 6 | Switch | 1 | A-10 **falta documentación** |
| 7 | Textarea | 1 | A-11 **falta documentación** |
| 8 | Toast | 1 | A-12 **falta documentación** |
| 9 | Badge | 0 | — |

**Recuento por tipo:** falta un componente **6** · falta documentación **5** · API confusa **2**.

**Domina «falta un componente»:** la pantalla de chat se ha tenido que montar a mano porque faltan el aviso fijo, el avatar, la burbuja, el estado vacío, las sugerencias y el compositor. Le sigue «falta documentación»: todos los contratos son `general` y ninguno dice dónde se usa.

## 8. Cómo se ha calculado

Receta completa en la skill (`.claude/skills/ds-audit/SKILL.md`, paso 8). En resumen: cada categoría es su porcentaje base **menos 10 por crítico, 4 por aviso y 1 por info**; letras A (90–100), B (80–89), C (70–79), D (60–69), E (40–59) y F (0–39); la global es la media, con tope de C si hay algún crítico.

- **Reglas de uso revisadas (20):** `Button` (ghost y borrar, dos primary, palabras del texto), `Card` (estado vacío, tarjeta dentro de tarjeta, primary del pie, `headingLevel`), `Badge` (estado con texto, no es botón), `Input` (etiqueta visible, `className` solo en el contenedor, una línea), `Textarea` (compositor), `Dialog` (confirmar al borrar) y las de `AGENTS.md` (aviso de IA, estado no solo con color, `iconStart` como componente, `type="submit"`, tamaños que existen, texto en Badge y Toast). Falla **6**: A-01, A-02, A-06, A-07, A-08 y A-13.
- **Clases de aspecto (332):** 263 en los 8 componentes y 69 en `antes.tsx`; 296 salen de un token (263 + 33) y 36 no. Las clases de comportamiento (`animate-spin`, `pointer-events-none`, `outline-none`, `resize-y`) no son de aspecto y no cuentan.

## 9. Descartados al comprobar y no comprobable

**16 candidatos del primer repaso no se sostuvieron al abrir los archivos** (el detalle, uno a uno, está en el informe de la tarea):

- **3 duplicados de un check** (`antes.tsx:70` icono con `size`/`stroke`, `:57` `h1` con `text-xl` y los azules distintos para lo mismo): ya los marca `npm run checks`.
- **13 falsos:** una `Textarea` en el chat (su contrato lo prohíbe con Enter); un `button` con estilos propios en una pantalla (no hay ninguno); `input`, `textarea` o `dialog` a mano (son el interior de su propio componente); `className="mx-auto max-w-md"` en `Card` y `className="flex-1"` en `Input` (solo colocan); `outline-none` en `Input.tsx:75` (el anillo de foco está en la caja que lo envuelve); clases sin token en componentes (`animate-spin`…, son comportamiento); 4 tokens de foco «sin usar» (entran por las clases `focus-ring-*`); tokens fantasma (0: toda clase con forma de token existe en el CSS compilado); `ghost` en los botones «Cerrar» de `Dialog` y `Toast` (no borran); contratos sin `where` (solo se exige en `specific`); `Badge` «IA» (es una categoría, vale); dos botones `primary` juntos (no los hay).

**No comprobable leyendo el código:** que los textos reales de los avisos sean amables y sin culpa (`content.rules` de `Input`, `Toast` y `Dialog`) y el orden de lectura del chat con un lector de pantalla.
