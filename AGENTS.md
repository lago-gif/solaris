# AGENTS.md

Manual de trabajo para agentes de IA en este repositorio. Léelo entero antes de cada tarea.

## Qué es

**solaris-ds** es el design system de **solaris-app**, una app de salud personal: recetas y medicación, análisis y chequeos, citas, consultas grabadas con notas, un agente de IA para hablar de cómo se siente, objetivos de revisiones anuales y un panel de datos. Aporta los tokens y los componentes con los que se construye. Más contexto en el [README](./README.md).

Ten siempre presente que son **datos de salud** y que la usan personas de cualquier edad y soltura digital:
- La accesibilidad (WCAG 2.2 AA) es obligatoria en todo componente: sigue las 4 reglas de [`docs/accesibilidad.md`](docs/accesibilidad.md).
- Los estados de salud nunca se comunican solo con color: siempre con texto o icono además.
- La UI del agente de IA deja claro que habla una IA y que no sustituye al personal sanitario.
- Grabar, guardar o compartir datos siempre se muestra y se confirma.

## Tecnología

**React** con **TypeScript** (estricto: tipa las props y no uses `any`), **Vite**, **Tailwind CSS**, **Tabler Icons**, **Storybook** y **Vitest**.
- **No instales librerías de componentes ni de UI** (MUI, Chakra, shadcn/ui, Radix, Headless UI, Ant Design, etc.). Si crees que hace falta una, pregunta antes.
- **Iconos solo de Tabler Icons** (`@tabler/icons-react`). No pegues SVG sueltos si existe el icono.

## Antes de escribir código

1. Lee el contrato del componente que vas a usar o cambiar, en `contracts/`.
2. Usa los nombres de [`docs/prop-map.md`](docs/prop-map.md).
3. Repasa los checklist de las 4 reglas de `docs/accesibilidad.md`.
4. Usa las skills que existan en `.claude/skills/` para la tarea, en vez de hacerla a mano.
5. Antes de crear un componente nuevo, busca uno parecido: si hace **la misma función**, añade una variante o una prop al que existe; si hace **otra función**, aunque se parezca, crea uno nuevo (un acordeón no es un desplegable).

## Antes de terminar

Todo lo nuevo, sea un componente, una pantalla o un prototipo, tiene que cumplir esto antes de darlo por terminado:
- Usa solo componentes del design system, importados de `@/components`.
- Usa solo tokens y los nombres del prop map.
- Cumple las 4 reglas de `docs/accesibilidad.md`.
- Pasan `npm run tokens -- --check`, `npm run build` y `npm test`.

## 5 reglas críticas

| # | Regla | Cómo se comprueba |
|---|---|---|
| 1 | Sin valores escritos a mano | Buscar en `src/components/` colores hex, colores de la paleta de Tailwind (`blue-700`), valores entre corchetes (`w-[80%]`), medidas en `px` y `size=` o `stroke=` en iconos: 0 resultados |
| 2 | Solo nombres del prop map | Buscar en `src/components/` los nombres de la columna Prohibido de `docs/prop-map.md`: 0 resultados |
| 3 | Cada componente tiene contrato | Existe su `contracts/*.json`, cumple `contracts/contract.schema.json` y su estado en `docs/componentes.md` no es `draft` por el criterio 1 |
| 4 | Accesibilidad según `docs/accesibilidad.md` | Su historia Teclado y el panel Accessibility de Storybook pasan, y `npm run contrast` no marca fallos |
| 5 | Tokens y Figma sin diferencias | Si cambia `tokens/tokens.json`, la misma PR sincroniza Figma con `tokens-to-figma`: `figma/variables.json` con `syncedAt` nuevo y el mismo recuento de variables. Si no coinciden, se actualiza Figma, no los tokens |

## Reglas de uso

Las que un script no puede comprobar del todo: las de cada componente, en `guidelines` y `content` de su contrato en `contracts/`, y las de los tokens, en la sección "Reglas de uso" de [`tokens/README.md`](tokens/README.md).

## Permisos

- **Claude decide** (lo hace solo): escribir y cambiar código, historias, tests y documentación dentro de lo que pide la tarea; ejecutar los comandos; crear ramas y abrir PR; y reparar solo lo que dice el [ADR-005](docs/adr/005-autorreparacion.md) cuando falla un check.
- **Una persona decide** (Claude lo propone en la PR y espera a que se apruebe), una línea por cosa; el detalle está en [`docs/adr/005-autorreparacion.md`](docs/adr/005-autorreparacion.md):
  - un token nuevo o cambiado;
  - un contraste que falla;
  - un cambio de contrato o de la API de un componente;
  - un cambio hecho en Figma que no está en el código;
  - borrar un componente o marcarlo como `deprecated` (antes se enseña en `docs/relaciones.json` dónde se usa);
  - un componente nuevo;
  - un nombre nuevo del prop map;
  - un ADR nuevo;
  - fusionar a `main`.

## Dónde está cada cosa

- `README.md`: qué es el proyecto y cómo arrancarlo.
- `docs/adr/`: las decisiones del design system, una por archivo.
- `docs/prop-map.md`: los nombres de props y variantes, correctos y prohibidos.
- `docs/accesibilidad.md`: las 4 reglas de accesibilidad con su checklist.
- `docs/componentes.md`: el estado de cada componente (ADR-004). Generado por `npm run checks`; no se edita.
- `docs/checks.md`: qué revisa cada uno de los 5 checks, en lenguaje llano.
- `docs/relaciones.json`: el mapa del DS (quién usa a quién, cuántas veces y con qué tokens). Generado.
- `metrics/`: `metrics.json`, lo que leen las páginas de Datos de Storybook (estado de cada componente, notas por área, accesibilidad, Figma y preparación para IA) con su histórico por fecha. Generado.
- `docs/audit.md`: la auditoría inicial, con los fallos que motivaron estas reglas.
- `docs/auditoria.md`: la auditoría del uso del DS (notas, hallazgos y fricción), la escribe la skill `ds-audit`; no se edita a mano. Su resumen está en la clave `auditoria` de `metrics/metrics.json`.
- `docs/tokens.md`, `docs/contraste.md` y `docs/figma-map.md` (cómo cada prop pasa a Figma): generados por `npm run tokens`, `npm run contrast` y `npm run figma-map`; no se editan.
- `src/components/`: los componentes, con su historia y su test, y su índice `index.ts`.
- `src/screens/`: pantallas hechas con los componentes.
- `src/styles/`: el CSS generado desde los tokens; no se edita.
- `tokens/tokens.json`: los tokens, única fuente de valores visuales.
- `tokens/README.md`: cómo se crea, se nombra y se usa un token.
- `tokens/contrast-pairs.json`: las reglas de contraste por grupos.
- `contracts/`: un contrato por componente y su molde `contract.schema.json`.
- `evals/`: los encargos y los resultados con los que se mide cuánto acierta Claude con el DS. **Solo se lee para corregir un intento, nunca al construir:** si estás haciendo una tarea, no abras esta carpeta.
- `scripts/`: los scripts de `npm run tokens` y `npm run contrast`; `scripts/checks.mjs` y `scripts/checks/` son los 5 checks.
- `.claude/skills/`: las skills del proyecto, una carpeta por skill con su `SKILL.md`.
- `figma/`: lo que se ha sincronizado con Figma; `variables.json` guarda los ids de variables y estilos y `reglas.json`, las reglas para convertir props en propiedades de Figma.

## Comandos

- `npm run dev`: la app en localhost:3000.
- `npm run storybook`: el catálogo en localhost:6006.
- `npm run build`: comprueba los tipos y compila la app.
- `npm run build-storybook`: compila Storybook, como hace GitHub al publicar.
- `npm run lint`: revisa el código con ESLint.
- `npm test`: los tests de lógica de cada componente.
- `npm run tokens`: genera el CSS y `docs/tokens.md` desde `tokens.json`; con `-- --check` solo comprueba que están al día.
- `npm run contrast`: comprueba el contraste de los colores y escribe `docs/contraste.md`.
- `npm run checks`: ejecuta los 5 checks de las reglas críticas, calcula el estado de cada componente y escribe `docs/componentes.md`, `metrics/metrics.json` y `docs/relaciones.json`; con `-- --check` no escribe y falla si están desfasados. Necesita `npx playwright install chromium` la primera vez. Lo que revisa cada check está en `docs/checks.md`.
- `npm run evals`: genera `evals/resultados.md` desde `evals/resultados.json`; con `-- --check` solo comprueba que está al día.

## Errores típicos

- Copiar los estilos de un componente para hacer una pieza nueva (aviso, avatar, burbuja de chat): crea el componente con su historia.
- Escribir en una pantalla un tamaño de texto, un radio o un gris que ningún componente usa, o un icono de 18 px: usa el token que existe o propón uno.
- Usar `ghost` en un botón que borra datos: es `danger`.
- Pasar el icono como elemento, `iconStart={<IconPlus />}`: se pasa el componente, `iconStart={IconPlus}`.
- Poner un botón de envío dentro de un formulario sin `type="submit"`: por defecto es `type="button"`.
- Pedir un tamaño que el componente no tiene (`<Badge size="lg">`): mira sus valores en su contrato.
- Estilar el campo de un Input o Textarea con `className`: va al contenedor, no al campo.
- Dejar un Badge o un Toast solo con color o icono: llevan siempre texto.

## Mantenimiento

Cuando crees o cambies algo, actualiza **en la misma PR** su propio archivo: el contrato, los tokens, la skill o el ADR, y ejecuta `npm run checks` para que `docs/componentes.md` y `metrics/` queden al día.
- En este archivo solo se añade una línea en "Dónde está cada cosa" si hay un archivo o una carpeta nuevos, y una fila en "Decisiones" si hay un ADR nuevo.
- Nunca se copia aquí lo que ya está en otro archivo: se dice dónde está.

## Cómo trabajamos

- **Idioma:** responde, comenta y escribe documentación en **español**.
- **Siempre en una rama con PR.** No subas cambios directamente a `main`.
- **Explica los cambios sin jerga**, en la PR y al resumir el trabajo: qué ha cambiado, por qué y cómo se nota. Si un término técnico es inevitable, explícalo en una frase.
- **Si cambias `package.json`, actualiza `package-lock.json` en la misma PR** (con `npm install`) y sube los dos archivos juntos.

## Decisiones

Las decisiones del design system viven en `docs/adr/`, una por archivo. Léelas antes de cambiar el alcance, los tokens, los nombres de props, la accesibilidad o las reglas de salud. **Nunca las contradigas sin escribir un ADR nuevo**: si una tarea choca con un ADR, explica el conflicto y propón un ADR que lo sustituya.

| ADR | Decisión | Estado |
|---|---|---|
| [ADR-001 · Alcance y principios](docs/adr/001-alcance.md) | Alcance (web React, una marca, tema claro), tokens semánticos y 5 principios comprobables | Aceptado. Sustituido en parte por ADR-002 (la prop `tone`, la prop `error` y el principio 3) |
| [ADR-002 · API de los componentes](docs/adr/002-api.md) | Nombres de props y variantes según `docs/prop-map.md`, el nombre que un agente usaría por defecto, atributos de HTML que no se renombran y quién decide un nombre nuevo | Aceptado |
| [ADR-003 · Fuente de verdad](docs/adr/003-fuente-de-verdad.md) | Los tokens y los contratos mandan; Figma y Storybook son reflejos; si no coinciden se actualiza Figma, no los tokens | Aceptado |
| [ADR-004 · Estado de los componentes](docs/adr/004-estado-de-componentes.md) | El estado (`draft`, `beta`, `stable`) se calcula con 5 criterios y nunca se edita a mano; `deprecated` es el único manual | Aceptado |
| [ADR-005 · Autorreparación](docs/adr/005-autorreparacion.md) | Claude solo arregla lo que tiene una única respuesta correcta ya escrita (valor con su token, nombre prohibido, historia que falta, archivo sin regenerar, Figma desfasado); todo lo demás lo decide una persona | Aceptado |
