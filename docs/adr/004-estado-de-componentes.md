# ADR-004 · Estado de los componentes: se calcula, nunca se edita a mano

| | |
|---|---|
| **Estado** | Aceptado |
| **Fecha** | 18 de diciembre de 2026 |
| **Autor** | lago-gif |
| **Decide** | lago-gif |
| **Completa a** | [ADR-001](./001-alcance.md) (las 5 reglas críticas), [ADR-002](./002-api.md) (los contratos y los nombres) y [ADR-003](./003-fuente-de-verdad.md) (Figma refleja el código). No sustituye a ninguno. |

## Estado

**Aceptado** el 18 de diciembre de 2026.

Esta decisión se aplica al estado de todos los componentes de `src/components/`. Para cambiarla, se escribe un ADR nuevo que la sustituya; este archivo no se edita para cambiar lo decidido.

## Contexto

Hoy el estado de cada componente está en `docs/componentes.md`, una tabla con ✅ que alguien rellena a mano. Tiene dos problemas:

- **Se queda vieja sin que nadie lo note.** Un componente puede seguir con ✅ en «Accesibilidad» después de que cambie su código, o en «Figma» después de que cambie su contrato.
- **Depende de que alguien se acuerde de mirarlo.** No hay nada que diga, en una PR, que un componente ha dejado de cumplir lo que se prometió de él.

Con agentes de IA que crean y cambian componentes, un estado escrito a mano no sirve de garantía: lo mismo que escribe el código escribiría el ✅. Un estado en el que se pueda confiar es el que sale de comprobar el componente, cada vez.

## Decisión

### 1. El estado se calcula, nunca se edita a mano

El estado de un componente **sale de comprobar cinco criterios**. Nadie lo escribe: ni una persona ni un agente. Si un archivo muestra el estado, se genera, y una comprobación falla si no coincide con lo calculado (como ya pasa con `resultados.md` y `docs/tokens.md`).

**La única excepción es `deprecated`** (apartado 3).

### 2. Los estados

Un componente tiene un solo estado, el más alto cuyas condiciones cumple:

| Estado | Qué significa | Condición |
|---|---|---|
| `draft` | Existe, pero todavía no es de fiar. | Existe en `src/components/` y falla algún criterio. |
| `beta` | Se puede usar en pantallas. | Cumple los **5 criterios**. |
| `stable` | Está terminado y también en Figma. | Es `beta` **y**, además, está en Figma y alineado con el código. |
| `deprecated` | No se debe usar en pantallas nuevas. | Se marca **a mano** (apartado 3). |

### 3. Los cinco criterios

1. **Contrato completo y código igual que él.** Existe su `contracts/*.json`, cumple `contracts/contract.schema.json`, y el código coincide con lo que dice: las mismas props, los mismos valores de cada variante y el mismo valor por defecto.
2. **Historias y test.** Su archivo de historias de Storybook tiene una historia por cada variante y cada estado de su contrato (`states.authored`), y existe su test de lógica y pasa.
3. **Solo tokens.** Ningún valor escrito a mano en el componente: ni colores hex ni de la paleta de Tailwind, ni valores entre corchetes, ni medidas en `px`, ni `size=` o `stroke=` en los iconos (regla crítica 1 de `AGENTS.md`).
4. **Accesibilidad según `docs/accesibilidad.md`.** Su historia **Teclado** pasa, el panel Accessibility de Storybook no marca fallos en ninguna de sus historias y `npm run contrast` no marca fallos en sus colores.
5. **Los evals que lo usan aciertan.** Un eval de `evals/prompts/` **usa** un componente si el checklist del eval lo nombra (por ejemplo, el 02 usa `Input`, `Button` y `Toast`). Si algún eval lo usa, **ese eval acierta**: en el bloque `after` (rama `main`) de `evals/resultados.json`, al menos 4 de sus 5 intentos revisados cumplen los 6 puntos. Un eval sin intentos revisados **no acierta**: lo que no se ha medido no se da por bueno. **Si ningún eval usa el componente, este criterio no cuenta**: ni suma ni resta.

### 4. De `beta` a `stable`

Un componente es `stable` cuando es `beta` y además cumple las dos condiciones de Figma:

- **Está en Figma:** consta en `figma/components.json`.
- **Está alineado con el código:** las propiedades que constan en `figma/components.json` (nombre, tipo, valores y orden) son las que pide hoy `docs/figma-map.md`, generado del código y del contrato actuales.

**Si el código cambia y Figma no, vuelve a `beta`.** Se nota solo, porque el mapa nuevo ya no coincide con lo que está anotado de Figma. Vuelve a `stable` cuando se actualiza Figma con la skill `components-to-figma`, según el ADR-003: el código manda y Figma se corrige.

### 5. `deprecated`, el único estado manual

- Se marca a mano, porque es una decisión de producto («ya no se usa») que ninguna comprobación puede deducir.
- Se marca en el contrato del componente, con el motivo y con qué se usa en su lugar. Qué campo lleva eso lo concreta la PR que construya las comprobaciones, y lo aprueba **lago-gif** (un cambio de contrato lo decide una persona, según `AGENTS.md`).
- **`deprecated` manda sobre lo calculado:** aunque cumpla todo, sigue siendo `deprecated`. El resto de criterios se siguen calculando y publicando, para saber en qué estado estaba.

### 6. Dónde se ve

- **`docs/componentes.md`** y un archivo de métricas con el histórico por fecha se **generan** a partir de las comprobaciones. Dejan de editarse a mano.
- Las comprobaciones se ejecutan con un comando (`npm run checks`) y en cada PR. Ese trabajo se hace en PR aparte. **Hasta entonces, la tabla de `docs/componentes.md` sigue como está.**

## Consecuencias

### Lo que ganamos

- **Un estado en el que se puede confiar:** si un componente deja de cumplir algo, su estado baja en la siguiente PR, sin que nadie lo apunte.
- **Los evals pasan a servir de algo más:** medir si Claude acierta con el DS decide si un componente está listo.
- **Una respuesta clara a «¿puedo usarlo en una pantalla?»:** `beta` o `stable` sí; `draft` no; `deprecated`, tampoco en pantallas nuevas.

### Lo que cuesta

- **Hay que construir las comprobaciones** (una por criterio) y mantenerlas al día. Los criterios 1 y 2 piden además comparar el código con el contrato y las historias con sus variantes, que hoy no se comprueba con ningún script.
- **El criterio 5 depende de los evals:** hay que mantener `evals/resultados.json` al día y revisado por una persona. Si cambian los encargos o el checklist, el estado de los componentes que usan ese eval puede cambiar.
- **El umbral «4 de 5» es una decisión de este ADR.** Con 5 intentos por eval una cifra así es orientativa; si se quiere otro umbral, se cambia con un ADR nuevo.
- **Cada cambio en un componente puede bajar su estado,** y para recuperarlo hay que arreglar lo que falla, no editar la tabla.

### Lo que no cambia

- **Las 5 reglas críticas de `AGENTS.md`** y los ADR 001 a 003.
- **Quién aprueba:** un componente nuevo, un cambio de contrato y un token nuevo siguen decidiéndolos una persona (lago-gif).
- **Los componentes existentes:** no se renombra ni se toca ninguno por este ADR.
