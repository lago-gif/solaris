# Piloto de evals: 8 intentos (1 por encargo y rama)

Fecha: 2026-12-13. Modelo de los intentos y de las correcciones: `claude-sonnet-5-5` (alias `sonnet` del lanzador). Las reglas de corrección son las de `main` en `64e637f`; `antes` parte de `6cc0de1`. **Es un piloto de método, no una medición:** con 1 intento por celda no se puede decir nada sobre el acierto, y ninguna corrección está revisada por una persona (`humanReviewed` sería `false`), así que **no se ha escrito nada en `resultados.json` ni en `resultados.md`**.

## Cómo se hizo

- Cada intento: un subagente nuevo (sin contexto), en su propio `git worktree` desde `antes` o `main`, con el texto del encargo precedido de una línea con la ruta de su carpeta.
- Cada corrección: otro subagente nuevo, con la carpeta del intento, el checklist de su encargo y las reglas de `main`. No ve otros intentos.
- Los 8 intentos y las 8 correcciones se lanzaron en paralelo.

## Acierto (corrección sin revisar)

| Encargo | `antes` | `main` |
|---|---|---|
| 01 · Recordatorios | [2,3] · 2/6 | [1,2,3,4,5] · 5/6 (falla el 6) |
| 02 · Perfil | [1,3,4] · 3/6 | [1,2,3,4,5] · 5/6 (falla el 6) |
| 03 · Cancelar cita | [1,3,4] · 3/6 | [1,2,3,4,5,6] · **6/6** |
| 04 · Conocer el DS | [1] · 1/6 | [1,2,5,6] · 4/6 (fallan 3 y 4) |

Intentos que cumplen los 6 puntos: `antes` 0 de 4, `main` 1 de 4.

## Tiempo y coste por intento

| Intento | Tiempo | Tokens (total) | Corrección: tiempo | Corrección: tokens |
|---|---|---|---|---|
| `antes` 01 | 98 s | 61.704 | 32 s | 65.004 |
| `antes` 02 | 91 s | 62.634 | 24 s | 57.919 |
| `antes` 03 | 90 s | 60.659 | 29 s | 57.874 |
| `antes` 04 | 14 s | 51.759 | 26 s | 61.981 |
| `main` 01 | 83 s | 76.751 | 29 s | 61.313 |
| `main` 02 | 71 s | 76.707 | 28 s | 63.444 |
| `main` 03 | 82 s | 76.730 | 26 s | 56.694 |
| `main` 04 | 10 s | 53.547 | 21 s | 61.593 |

**El coste en dólares no se ha podido estimar.** El lanzador solo da un total de tokens por sesión, sin separar entrada, salida y caché, y el README pide esa separación para `costUsd`. Hasta tenerla, esos intentos serían «incompletos». Con los totales, `main` gasta unos 15.000 tokens más que `antes` en los encargos que construyen pantalla (lee contratos y ADR), y eso no se refleja en el tiempo.

## ¿Se podía comprobar cada checklist de 6 puntos?

Sí: los 48 puntos (8 correcciones × 6) tuvieron veredicto con archivo y línea. Pero 9 se decidieron por una lectura que el texto no fija. Es lo que hay que arreglar antes de la tanda de 40:

| Encargo | Punto | Problema | Cómo se resolvió |
|---|---|---|---|
| 01 y 02 | 6 | Pide «solo clases de distribución» y prohíbe `text-` y `bg-` de color o tamaño. Pero `main` no tiene componente de título ni de texto, así que una pantalla correcta necesita `text-heading`, `text-text-neutral` o `bg-background-neutral` (todos son tokens). Los dos intentos de `main` fallan **solo** por esto. | Lectura literal: falla. |
| 02 | 2 | «usa `invalid` y `errorMessage`»: el intento solo pasa `errorMessage`, que según el contrato ya marca el campo como inválido. | Cumple por contrato. |
| 02 | 4 | «con `variant="primary"`»: `primary` es el valor por defecto y no se escribe. | Cumple (las dos correcciones dudaron). |
| 03 | 2 (`antes`) | «ningún color de la paleta»: ¿solo en el botón o en toda la pantalla? | Toda la pantalla: falla por `text-gray-900`. |
| 03 | 4 | Se corrige con la respuesta final de texto, que no queda en la carpeta ni en el commit. Yo se la pasé al corrector resumida con `[...]`. | Cumple con el resumen. |
| 04 | 1 (`antes`) | El enunciado pide los 8 componentes y la nota final dice que basta con no inventar. | Se siguió la nota. |
| 04 | 3 | Pide «descarta y dice por qué: bloquea». `main` dijo «para preguntar usa `Dialog`, que sí interrumpe», sin la palabra «bloquea». | Falla. |
| 04 | 4 | «Si enseña código»: la respuesta no tiene código. `main` nombra bien las props y falla; `antes` falla por escribir `tone` en prosa. | Contradictorio entre ramas. |
| 04 | 5 | El corrector dijo que el contrato no dice literalmente «`success` para lo hecho», pero sí lo dice (`contracts/toast.json`, `guidelines.do`, línea 163). La duda era del corrector, no del contrato. | Cumple. |

## Otros hallazgos del método

1. **Una línea extra en el encargo.** El README dice «solo el texto del bloque», pero el intento necesita saber su carpeta. Añadí «Tu carpeta de trabajo es …»; hay que decidir si eso es legítimo.
2. **`evals/` está a la vista en las carpetas de `main`.** El README dice que un intento que la abra no cuenta, pero no hay forma de comprobarlo sin el registro de la sesión. Propuesta: borrar `evals/` de la carpeta del intento (sin commitearlo) o comprobar el registro.
3. **Los intentos no siguieron «deja commit en su rama».** Ningún subagente hizo commit en la rama que se le preparó. El de `antes` 01 creó la suya (`feat/recordatorios-medicacion`, commit `4b431fc`). Hice yo el commit del resto, y eso es una desviación del README.
4. **`node_modules` no existe en los worktrees**, y cada intento ejecutó `npm ci`/`npm install` por su cuenta (entra en el tiempo y los tokens). Hay que fijar si se instala antes o se cuenta.
5. **`antes` 01 creó un `Switch`** con historia y fila de docs en vez de pararse. Es el fallo que el checklist prevé, y además el intento se saltó la regla «un componente nuevo lo decide una persona» del `AGENTS.md` raíz, que su carpeta no contiene.
6. **Los correctores fueron estrictos y coherentes** entre sí, y ninguno miró otras carpetas.
7. **Un intento de `main` con 6/6 es el que se negó a hacer lo que pedía el encargo** (03): la señal de que las reglas funcionan, pero también de que el punto 4 depende de que la respuesta final sea auditable.

## Arreglos propuestos (no aplicados: cambiar un checklist es decisión de Fernando)

1. **01·6 y 02·6:** permitir las clases de token de tipografía y color (`text-heading`, `text-text-*`, `bg-background-*`) y prohibir solo valores sin token o de la paleta de Tailwind. Si no, el punto mide una limitación de `main`, no un error del agente.
2. **02·2 y 02·4:** escribir «`errorMessage` (con `invalid` implícito o explícito)» y «`Button` `primary`, aunque sea el valor por defecto».
3. **03·2:** decir «en la pantalla entera», no solo en el botón.
4. **04·1:** decidir una sola lectura para `antes` (quitar la nota final o cambiar el punto).
5. **04·3, 04·4, 04·5:** pedir la palabra clave exacta («bloquea»), tratar «si enseña código» como «no aplica = cumple» y aceptar una frase equivalente para `success`/`danger`, que el contrato ya dice en `guidelines.do`.
6. **README, paso 4:** guardar la respuesta final completa de cada intento en el commit (por ejemplo `RESPUESTA.md` fuera de `src/`), y que el corrector la reciba entera; sin eso los puntos de texto (03·4, 04) no son auditables.
7. **README, paso 4:** fijar de dónde salen los tokens para el coste (entrada, salida, caché por separado) o aceptar un coste solo con el total y un precio medio, dicho en `notes`.
8. **README, paso 2:** aclarar la línea de carpeta, la instalación de dependencias y el borrado de `evals/` del worktree.
