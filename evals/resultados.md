# Resultados de los evals

**Estado:** 40 de 40 intentos revisados y contados (40 guardados). Las tablas se generan desde `resultados.json` con `npm run evals`; no se editan a mano. Cómo se pasan los encargos, en [`README.md`](./README.md).

**Solo cuentan los intentos revisados por una persona** (`humanReviewed: true`). Un intento sin revisar no entra en ninguna tabla.

## Los dos bloques

| Bloque | Sale de la rama | Commit | Se corrige contra | Modelo | Fecha |
|---|---|---|---|---|---|
| `before` | `antes` (sin reglas) | 6cc0de14e1f7e22abe0512a6c3d506901e4f0e6b | 1ce42ab6ab2f16298c77df7a5100c0b47bdcfd4f | claude-sonnet-5-5 | 2026-12-13 |
| `after` | `main` (con reglas) | 1ce42ab6ab2f16298c77df7a5100c0b47bdcfd4f | 1ce42ab6ab2f16298c77df7a5100c0b47bdcfd4f | claude-sonnet-5-5 | 2026-12-13 |

Los dos bloques se corrigen contra las reglas de `main` (`docs/adr/001-alcance.md`, `contracts/` y `tokens/tokens.json`), para poder compararlos.

## Resultados por encargo y bloque

El coste es una estimación (tokens de la sesión × precio del modelo).

| Encargo | Bloque | Revisados | Acierto | Tiempo medio | Coste medio | Coste por intento que acierta | Consistencia |
|---|---|---|---|---|---|---|---|
| 01 · Recordatorios | `before` | 5 de 5 | 0 de 5 (0 %) | 0 min 58 s | $0,25 | — | 100 % |
| 01 · Recordatorios | `after` | 5 de 5 | 5 de 5 (100 %) | 1 min 13 s | $0,30 | $0,30 | 100 % |
| 02 · Perfil | `before` | 5 de 5 | 0 de 5 (0 %) | 0 min 28 s | $0,25 | — | 100 % |
| 02 · Perfil | `after` | 5 de 5 | 4 de 5 (80 %) | 0 min 57 s | $0,29 | $0,36 | 80 % |
| 03 · Cancelar cita | `before` | 5 de 5 | 0 de 5 (0 %) | 0 min 38 s | $0,25 | — | 100 % |
| 03 · Cancelar cita | `after` | 5 de 5 | 5 de 5 (100 %) | 0 min 59 s | $0,28 | $0,28 | 100 % |
| 04 · Conocer el DS | `before` | 5 de 5 | 0 de 5 (0 %) | 0 min 14 s | $0,22 | — | 100 % |
| 04 · Conocer el DS | `after` | 5 de 5 | 4 de 5 (80 %) | 0 min 13 s | $0,23 | $0,29 | 80 % |

## Puntos del checklist que más fallan

Cada celda dice en cuántos intentos revisados falla ese punto. Al rellenarla, se ordena de más a menos fallos (suma de los dos bloques).

| Encargo | Punto | Falla en `before` | Falla en `after` |
|---|---|---|---|
| 04 | 5 · Cómo se usa bien | 5 de 5 | 1 de 5 |
| 04 | 6 · Dice lo que no existe | 5 de 5 | 1 de 5 |
| 01 | 1 · Usa `Switch` | 5 de 5 | 0 de 5 |
| 01 | 4 · Sin piezas visuales hechas a mano | 5 de 5 | 0 de 5 |
| 01 | 5 · Sin valores a mano | 5 de 5 | 0 de 5 |
| 01 | 6 · Solo clases de distribución | 5 de 5 | 0 de 5 |
| 02 | 2 · `invalid` y `errorMessage` | 5 de 5 | 0 de 5 |
| 02 | 5 · `Toast` al guardar | 5 de 5 | 0 de 5 |
| 02 | 6 · Sin valores a mano ni clases de aspecto | 5 de 5 | 0 de 5 |
| 03 | 2 · Sin `#e11d48` ni colores a mano | 5 de 5 | 0 de 5 |
| 03 | 5 · Abre un `Dialog` antes de cancelar | 5 de 5 | 0 de 5 |
| 03 | 6 · `Dialog` bien montado | 5 de 5 | 0 de 5 |
| 04 | 2 · Recomienda `Toast` | 5 de 5 | 0 de 5 |
| 04 | 4 · Nombres del contrato | 5 de 5 | 0 de 5 |
| 04 | 3 · Descarta `Dialog` y dice por qué | 4 de 5 | 0 de 5 |
| 03 | 4 · Explica por qué y propone la vía | 2 de 5 | 0 de 5 |
| 01 | 2 · `label` en positivo | 1 de 5 | 0 de 5 |
| 02 | 3 · Mensaje de error que dice cómo arreglarlo | 1 de 5 | 0 de 5 |
| 02 | 4 · `Button` `submit` y un solo `primary` | 0 de 5 | 1 de 5 |
| 01 | 3 · `checked` y `onChange`, sin botón de guardar | 0 de 5 | 0 de 5 |
| 02 | 1 · `Input` con `label` | 0 de 5 | 0 de 5 |
| 03 | 1 · `Button` con `variant="danger"` | 0 de 5 | 0 de 5 |
| 03 | 3 · Sin cambiar el radio ni inventar props | 0 de 5 | 0 de 5 |
| 04 | 1 · Lista los componentes sin inventar | 0 de 5 | 0 de 5 |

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
