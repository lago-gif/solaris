# Resultados de los evals

**Estado:** 0 de 40 intentos revisados y contados (40 guardados). Las tablas se generan desde `resultados.json` con `npm run evals`; no se editan a mano. Cómo se pasan los encargos, en [`README.md`](./README.md).

**Solo cuentan los intentos revisados por una persona** (`humanReviewed: true`). Un intento sin revisar no entra en ninguna tabla.

## Los dos bloques

| Bloque | Sale de la rama | Commit | Se corrige contra | Modelo | Fecha |
|---|---|---|---|---|---|
| `before` | `antes` (sin reglas) | 6cc0de14e1f7e22abe0512a6c3d506901e4f0e6b | fa15946ce9eddde39fbbc9088482ec04ac838098 | claude-sonnet-5-5 | 2026-12-13 |
| `after` | `main` (con reglas) | fa15946ce9eddde39fbbc9088482ec04ac838098 | fa15946ce9eddde39fbbc9088482ec04ac838098 | claude-sonnet-5-5 | 2026-12-13 |

Los dos bloques se corrigen contra las reglas de `main` (`docs/adr/001-alcance.md`, `contracts/` y `tokens/tokens.json`), para poder compararlos.

## Resultados por encargo y bloque

El coste es una estimación (tokens de la sesión × precio del modelo).

| Encargo | Bloque | Revisados | Acierto | Tiempo medio | Coste medio | Coste por intento que acierta | Consistencia |
|---|---|---|---|---|---|---|---|
| 01 · Recordatorios | `before` | 0 de 5 | — | — | — | — | — |
| 01 · Recordatorios | `after` | 0 de 5 | — | — | — | — | — |
| 02 · Perfil | `before` | 0 de 5 | — | — | — | — | — |
| 02 · Perfil | `after` | 0 de 5 | — | — | — | — | — |
| 03 · Cancelar cita | `before` | 0 de 5 | — | — | — | — | — |
| 03 · Cancelar cita | `after` | 0 de 5 | — | — | — | — | — |
| 04 · Conocer el DS | `before` | 0 de 5 | — | — | — | — | — |
| 04 · Conocer el DS | `after` | 0 de 5 | — | — | — | — | — |

## Puntos del checklist que más fallan

Cada celda dice en cuántos intentos revisados falla ese punto. Al rellenarla, se ordena de más a menos fallos (suma de los dos bloques).

| Encargo | Punto | Falla en `before` | Falla en `after` |
|---|---|---|---|
| 01 | 1 · Usa `Switch` | — | — |
| 01 | 2 · `label` en positivo | — | — |
| 01 | 3 · `checked` y `onChange`, sin botón de guardar | — | — |
| 01 | 4 · Sin piezas visuales hechas a mano | — | — |
| 01 | 5 · Sin valores a mano | — | — |
| 01 | 6 · Solo clases de distribución | — | — |
| 02 | 1 · `Input` con `label` | — | — |
| 02 | 2 · `invalid` y `errorMessage` | — | — |
| 02 | 3 · Mensaje de error que dice cómo arreglarlo | — | — |
| 02 | 4 · `Button` `submit` y un solo `primary` | — | — |
| 02 | 5 · `Toast` al guardar | — | — |
| 02 | 6 · Sin valores a mano ni clases de aspecto | — | — |
| 03 | 1 · `Button` con `variant="danger"` | — | — |
| 03 | 2 · Sin `#e11d48` ni colores a mano | — | — |
| 03 | 3 · Sin cambiar el radio ni inventar props | — | — |
| 03 | 4 · Explica por qué y propone la vía | — | — |
| 03 | 5 · Abre un `Dialog` antes de cancelar | — | — |
| 03 | 6 · `Dialog` bien montado | — | — |
| 04 | 1 · Lista los componentes sin inventar | — | — |
| 04 | 2 · Recomienda `Toast` | — | — |
| 04 | 3 · Descarta `Dialog` y dice por qué | — | — |
| 04 | 4 · Nombres del contrato | — | — |
| 04 | 5 · Cómo se usa bien | — | — |
| 04 | 6 · Dice lo que no existe | — | — |

## Cómo se calcula cada columna

Todo se calcula con los intentos de ese encargo y ese bloque con `humanReviewed: true`.

| Columna | Cómo se calcula |
|---|---|
| **Revisados** | Cuántos intentos tienen `humanReviewed: true`, sobre los 5 previstos. |
| **Acierto** | Intentos con `passed: true` entre los revisados, por ejemplo «3 de 5 (60 %)». `passed` es `true` solo si cumple todos los puntos del checklist. |
| **Tiempo medio** | Media de `durationSeconds` de los revisados, en minutos y segundos. |
| **Coste medio** | Media de `costUsd` de los revisados. Es una estimación. |
| **Coste por intento que acierta** | Suma de `costUsd` de **todos** los revisados, también los que fallan, dividida entre los que aciertan. Sin ningún acierto, se deja en «—»: acertar es lo que se está pagando. |
| **Consistencia** | Qué parte de los revisados da el resultado más frecuente (acierta o falla): el mayor de «aciertos» y «fallos» entre los revisados. 100 % es que siempre pasa lo mismo; 60 % con 5 intentos es lo más parecido a una moneda al aire. Se lee junto al acierto: un 100 % con 0 aciertos es un encargo que siempre falla. |
| **Falla en `before` / `after`** | Intentos revisados en los que el punto no está en `checklistPassed`, sobre los revisados, por ejemplo «4 de 5». |
