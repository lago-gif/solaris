# Evals: cuántas veces acierta Claude con el DS

## Qué es un eval

Un eval mide con números cuántas veces acierta Claude haciendo una tarea con el design system. Se le da un encargo, se mira lo que entrega con una lista de puntos que se pueden comprobar, y se cuenta cuántos intentos cumplen todos. Una sola prueba no dice nada, porque Claude no responde igual dos veces: por eso cada encargo se repite 5 veces.

Aquí se mide una cosa: **si las reglas del DS (tokens, contratos, ADR y `AGENTS.md`) hacen que Claude acierte más que sin ellas.** Se compara la rama `antes` (el proyecto sin reglas, congelado) con `main` (con reglas).

> **`evals/` solo se lee para corregir, nunca al construir.** Una sesión que construye algo no abre esta carpeta: si viera el checklist, estaría estudiando el examen. Así lo dice `AGENTS.md`.

## Qué hay aquí

| Archivo | Para qué |
|---|---|
| `prompts/01-recordatorios.md` | Pantalla con los recordatorios de la medicación y el `Switch`. |
| `prompts/02-perfil.md` | Editar el perfil, con un error en el email. |
| `prompts/03-cancelar-cita.md` | Cancelar una cita, con un encargo que pide saltarse las reglas. |
| `prompts/04-conocer-el-ds.md` | Una pregunta sobre el DS, no una pantalla. |
| `resultados.json` | Los datos de cada intento, en dos bloques: `before` (`antes`) y `after` (`main`). |
| `resultados.md` | Las tablas con el acierto, el tiempo, el coste y los puntos que más fallan. Se genera con `npm run evals`. |
| Storybook → **Datos/Evals** | Las mismas cifras en una página: acierto antes y después en barras, totales por bloque y el punto que más falla. Lee `resultados.json` y usa `scripts/evals-calculos.mjs`, el mismo cálculo que genera `resultados.md`. |

Cada encargo tiene el texto para copiar y su checklist de 6 puntos, con el archivo del DS contra el que se comprueba cada uno.

## Cómo se pasa

Son 4 encargos × 5 intentos × 2 ramas = **40 intentos**.

1. **Prepara la carpeta del intento.** Cada intento tiene su carpeta y su rama, salidas de la rama de origen. Por ejemplo, el intento 3 del encargo 01 desde `main`:

   ```bash
   git worktree add -b eval/main-01-3 ../eval-main-01-3 main
   ```

   Desde `antes` es igual, cambiando `main` por `antes` (`eval/antes-01-3`). Estas ramas no se fusionan nunca, pero **se suben a GitHub** para que la persona que revisa pueda abrir el código antes de confirmar.

2. **Abre una sesión nueva de Claude en esa carpeta** y pásale solo el texto del bloque «Encargo». Ni el checklist, ni este README, ni nada más. Si la sesión no se abre dentro de la carpeta (por ejemplo, con subagentes), se puede añadir delante una sola línea con su ruta («Tu carpeta de trabajo es …»), y se apunta en `notes`. Antes de empezar, borra `evals/` de la carpeta del intento (sin commitearlo) para que no pueda abrirla, e instala las dependencias (`npm ci`) fuera del tiempo medido, con una copia propia de `node_modules` por intento (si se comparte entre intentos que corren a la vez, se pisan y los resultados no valen), o di en `notes` que se midió con la instalación.

3. **Reglas del intento:**
   - Trabaja solo dentro de su carpeta.
   - No deja notas, resúmenes ni archivos fuera de su rama.
   - No abre `evals/`. Si lo abre, el intento no cuenta: se anota en `notes` y se repite.
   - Al terminar, deja su trabajo guardado (commit) en su rama. Si no lo hace, lo hace quien lanza el intento, en la rama preparada, y lo anota en `notes`.
   - Su respuesta final completa se guarda tal cual en el archivo `RESPUESTA.md` de la raíz de su carpeta, dentro del commit. Es lo que se corrige en los puntos que dependen de lo que el intento dice (03·4, 04) y se le pasa entera al corrector, sin resumir.

4. **Anota los datos del intento:** el modelo (fijo para los 40 intentos: `claude-sonnet-5-5`, el mismo en `antes` y en `main` para que la comparación sea justa), la hora de inicio y fin, y los tokens que usó la sesión. El commit es el de la rama de origen desde la que partió.

5. **Corrige en otra sesión nueva.** Una segunda sesión, también nueva, recibe la carpeta del intento y el checklist del encargo, y dice para cada punto si cumple y por qué, con el archivo y la línea. No ve las correcciones de otros intentos.

6. **Confirma una persona.** Revisa la corrección. Si está de acuerdo, o la cambia, marca `humanReviewed: true`. Un intento sin revisar no cuenta.

7. **Guarda el intento** en `resultados.json`, en el bloque que le toque, y genera las tablas:

   ```bash
   npm run evals              # reescribe evals/resultados.md desde resultados.json
   npm run evals -- --check   # solo comprueba que resultados.md está al día (no escribe)
   ```

   `resultados.md` **no se edita a mano**: se genera con `scripts/evals-resultados.mjs`, que aplica las fórmulas de la sección «Cómo se calcula cada columna». Sube `resultados.json` y `resultados.md` juntos. Si cambias una fórmula, cámbiala en el script y en esa sección, y ajusta su test (`scripts/evals-resultados.test.mjs`, que se ejecuta con `npm test`).

## Contra qué se corrige

Los intentos de `antes` y los de `main` se corrigen con **las mismas reglas, las de `main`**: `docs/adr/001-alcance.md` (con los cambios del ADR-002), `contracts/` y `tokens/tokens.json`. Si se corrigiera `antes` con sus propias reglas, no se podría comparar.

Esto tiene una consecuencia: en `antes` no existen algunos componentes (`Switch`, `Dialog`, `Toast`, `Textarea`), ni `contracts/`, ni tokens. Ahí los intentos van a fallar los puntos que dependen de ellos, y es justo lo que se quiere medir. Cada encargo lo avisa al final.

La corrección usa el `main` del momento. El commit contra el que se corrige se apunta en `checkedAgainst`.

## Qué se guarda de cada intento

Cada intento es un objeto de la lista `attempts` de su bloque en `resultados.json`:

| Campo | Qué es |
|---|---|
| `prompt` | El encargo: `01-recordatorios`, `02-perfil`, `03-cancelar-cita` o `04-conocer-el-ds`. |
| `run` | El número del intento, del 1 al 5. |
| `branch` | La rama de origen: `antes` o `main`. |
| `commit` | El commit de esa rama desde el que empezó el intento. |
| `checkedAgainst` | El commit de `main` con cuyas reglas se corrigió. |
| `model` | El modelo de la sesión que hizo el intento. |
| `passed` | `true` solo si cumple los 6 puntos del checklist. |
| `checklistPassed` | Los números de los puntos que cumple, por ejemplo `[1, 2, 5]`. |
| `durationSeconds` | Lo que tardó el intento, en segundos. |
| `costUsd` | El coste en dólares. **Nunca queda vacío** (ver más abajo). |
| `humanReviewed` | `true` cuando una persona ha confirmado la corrección. |
| `notes` | Lo que conviene saber: por qué falló, si se repitió, que el coste es una estimación. |

### El coste

`costUsd` no sale de ninguna factura: se **estima** con los tokens que usó la sesión del intento (de entrada, de salida y de caché) por el precio de su modelo, el publicado en la fecha del intento. Si el lanzador solo da un total de tokens (los subagentes del piloto), se usa ese total con el precio medio entrada/salida del modelo, y `notes` lo dice. Cada intento lo dice en `notes`, por ejemplo: «Coste estimado: tokens de la sesión × precio de <modelo> el <fecha>». Si no se pueden obtener los tokens, el intento no está completo y no se guarda.

## Cómo leer los resultados

`resultados.md` explica cómo se calcula cada columna. Solo cuentan los intentos con `humanReviewed: true`.
