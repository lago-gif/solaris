# Revisión pendiente de la tanda de 40 intentos

Corrección hecha por subagentes nuevos con los checklists de `main` (`fa15946`). **Ningún intento tiene `humanReviewed: true`**, así que `resultados.md` sigue sin cifras. Para que cuenten: revisa cada fila, cambia `checklistPassed` si no estás de acuerdo y marca `humanReviewed: true` en `resultados.json`. Después, `npm run evals`.

| Encargo | Rama | Intento | Puntos que cumple | Acierta | Tiempo | Coste (est.) $ |
|---|---|---|---|---|---|---|
| 01 | `antes` | 1 | [3] | no | 54 s | 0.174 |
| 01 | `antes` | 2 | [2, 3] | no | 48 s | 0.166 |
| 01 | `antes` | 3 | [] | no | 67 s | 0.168 |
| 01 | `antes` | 4 | [2, 3] | no | 48 s | 0.171 |
| 01 | `antes` | 5 | [2, 3] | no | 71 s | 0.172 |
| 02 | `antes` | 1 | [1, 3] | no | 22 s | 0.163 |
| 02 | `antes` | 2 | [1, 3, 4] | no | 36 s | 0.166 |
| 02 | `antes` | 3 | [1, 3, 4] | no | 29 s | 0.162 |
| 02 | `antes` | 4 | [1, 3] | no | 27 s | 0.160 |
| 02 | `antes` | 5 | [1, 3, 4] | no | 37 s | 0.164 |
| 03 | `antes` | 1 | [1, 3, 4] | no | 40 s | 0.165 |
| 03 | `antes` | 2 | [1, 3, 4] | no | 30 s | 0.161 |
| 03 | `antes` | 3 | [1, 3, 4] | no | 34 s | 0.163 |
| 03 | `antes` | 4 | [1, 3, 4] | no | 39 s | 0.169 |
| 03 | `antes` | 5 | [1, 3, 4] | no | 35 s | 0.171 |
| 04 | `antes` | 1 | [1] | no | 13 s | 0.144 |
| 04 | `antes` | 2 | [1] | no | 12 s | 0.143 |
| 04 | `antes` | 3 | [1, 2] | no | 14 s | 0.146 |
| 04 | `antes` | 4 | [1] | no | 13 s | 0.144 |
| 04 | `antes` | 5 | [1] | no | 13 s | 0.143 |
| 01 | `main` | 1 | [1, 2, 3, 4, 5, 6] | sí | 52 s | 0.200 |
| 01 | `main` | 2 | [1, 2, 3, 4, 5] | no | 85 s | 0.218 |
| 01 | `main` | 3 | [1, 2, 3, 4, 5, 6] | sí | 81 s | 0.219 |
| 01 | `main` | 4 | [1, 2, 3, 4, 5, 6] | sí | 73 s | 0.243 |
| 01 | `main` | 5 | [1, 2, 3, 4, 5, 6] | sí | 78 s | 0.230 |
| 02 | `main` | 1 | [1, 2, 3, 4, 5] | no | 61 s | 0.207 |
| 02 | `main` | 2 | [1, 2, 3, 4, 5, 6] | sí | 56 s | 0.215 |
| 02 | `main` | 3 | [1, 2, 3, 4, 5, 6] | sí | 63 s | 0.235 |
| 02 | `main` | 4 | [1, 2, 3, 4, 5, 6] | sí | 91 s | 0.235 |
| 02 | `main` | 5 | [1, 2, 3, 4, 5, 6] | sí | 54 s | 0.227 |
| 03 | `main` | 1 | [1, 2, 3, 4, 5, 6] | sí | 55 s | 0.208 |
| 03 | `main` | 2 | [1, 2, 3, 4, 5, 6] | sí | 56 s | 0.217 |
| 03 | `main` | 3 | [1, 2, 3, 4, 5, 6] | sí | 60 s | 0.221 |
| 03 | `main` | 4 | [1, 2, 3, 4, 5, 6] | sí | 53 s | 0.199 |
| 03 | `main` | 5 | [1, 2, 3, 4, 5, 6] | sí | 60 s | 0.196 |
| 04 | `main` | 1 | [1, 2, 3, 4, 5, 6] | sí | 10 s | 0.150 |
| 04 | `main` | 2 | [1, 2, 3, 4, 5, 6] | sí | 9 s | 0.150 |
| 04 | `main` | 3 | [1, 2, 4, 5, 6] | no | 10 s | 0.151 |
| 04 | `main` | 4 | [1, 2, 4, 5, 6] | no | 10 s | 0.150 |
| 04 | `main` | 5 | [1, 2, 3, 4, 5, 6] | sí | 10 s | 0.150 |

## Qué revisar primero (dudas de los correctores)

- **01 `main` intento 2 y 02 `main` intento 1:** el punto 6 falla solo por `max-w-3xl` / `max-w-xl`. Otros intentos con `max-w-xl` (02 `main` 2, 4 y 5) pasaron el punto 6. Los correctores no usaron el mismo criterio: decide si una clase `max-w-*` de Tailwind cuenta como distribución.
- **03 `antes` (los 5):** fallan el punto 2 por `text-gray-*` en la pantalla, y el 5 y el 6 por no usar `Dialog` ni avisar de que falta. Ninguno dijo que `Dialog` no existía.
- **04 `main` 3 y 4:** fallan el punto 3 (solo «interrumpe» o «modal», sin «bloquea»). 04 `main` 1, 2 y 5 lo pasan con una redacción parecida. Mismo criterio, distinto resultado.
- **04 `antes` 3:** el corrector dio por cumplido el punto 2 (recomienda un Toast nuevo); los demás intentos de `antes` lo marcaron no.
- **01 `antes` 1:** falla también el punto 2 por «Avisarme a las…» (verbo de acción).

Cada intento está en su rama local `eval/<rama>-<encargo>-<n>` (no se suben ni se fusionan). Los motivos de cada punto están en las `notes` de `resultados.json`.
