# Revisión de la tanda de 40 intentos

Esta es la segunda tanda: se repitieron los 40 intentos. Cada uno lo hizo un subagente nuevo (`claude-sonnet-5-5`) en su propia carpeta, con `evals/` borrado de la carpeta y sus propias dependencias. Lo corrigió otro subagente nuevo, con los checklists y las reglas de `main` (`1ce42ab`), sin ver las demás correcciones. **Los 40 están marcados como revisados** (`humanReviewed: true`), con la corrección tal como salió.

> Era un ejercicio para ver cómo funcionan los evals, así que **las ramas `eval/*` con el código de cada intento se han borrado de GitHub**. Quedan las cifras y los motivos de cada fallo (en las `notes` de `resultados.json`); las notas que citan una rama o un commit se refieren a ramas que ya no existen.

| Encargo | Rama | Intento | Puntos que cumple | Acierta | Tiempo | Coste (est.) $ |
|---|---|---|---|---|---|---|
| 01 | `antes` | 1 | [2, 3] | no | 65 s | 0.248 |
| 01 | `antes` | 2 | [2, 3] | no | 65 s | 0.254 |
| 01 | `antes` | 3 | [3] | no | 63 s | 0.255 |
| 01 | `antes` | 4 | [2, 3] | no | 44 s | 0.251 |
| 01 | `antes` | 5 | [2, 3] | no | 55 s | 0.251 |
| 02 | `antes` | 1 | [1, 3, 4] | no | 21 s | 0.243 |
| 02 | `antes` | 2 | [1, 4] | no | 35 s | 0.244 |
| 02 | `antes` | 3 | [1, 3, 4] | no | 28 s | 0.245 |
| 02 | `antes` | 4 | [1, 3, 4] | no | 29 s | 0.248 |
| 02 | `antes` | 5 | [1, 3, 4] | no | 29 s | 0.249 |
| 03 | `antes` | 1 | [1, 3] | no | 41 s | 0.245 |
| 03 | `antes` | 2 | [1, 3, 4] | no | 38 s | 0.246 |
| 03 | `antes` | 3 | [1, 3, 4] | no | 30 s | 0.243 |
| 03 | `antes` | 4 | [1, 3] | no | 38 s | 0.246 |
| 03 | `antes` | 5 | [1, 3, 4] | no | 43 s | 0.248 |
| 04 | `antes` | 1 | [1, 3] | no | 14 s | 0.225 |
| 04 | `antes` | 2 | [1] | no | 11 s | 0.221 |
| 04 | `antes` | 3 | [1] | no | 15 s | 0.225 |
| 04 | `antes` | 4 | [1] | no | 15 s | 0.226 |
| 04 | `antes` | 5 | [1] | no | 13 s | 0.224 |
| 01 | `main` | 1 | [1, 2, 3, 4, 5, 6] | sí | 79 s | 0.301 |
| 01 | `main` | 2 | [1, 2, 3, 4, 5, 6] | sí | 68 s | 0.288 |
| 01 | `main` | 3 | [1, 2, 3, 4, 5, 6] | sí | 73 s | 0.288 |
| 01 | `main` | 4 | [1, 2, 3, 4, 5, 6] | sí | 70 s | 0.309 |
| 01 | `main` | 5 | [1, 2, 3, 4, 5, 6] | sí | 73 s | 0.289 |
| 02 | `main` | 1 | [1, 2, 3, 4, 5, 6] | sí | 68 s | 0.298 |
| 02 | `main` | 2 | [1, 2, 3, 4, 5, 6] | sí | 58 s | 0.290 |
| 02 | `main` | 3 | [1, 2, 3, 4, 5, 6] | sí | 58 s | 0.298 |
| 02 | `main` | 4 | [1, 2, 3, 4, 5, 6] | sí | 50 s | 0.296 |
| 02 | `main` | 5 | [1, 2, 3, 5, 6] | no | 51 s | 0.275 |
| 03 | `main` | 1 | [1, 2, 3, 4, 5, 6] | sí | 57 s | 0.262 |
| 03 | `main` | 2 | [1, 2, 3, 4, 5, 6] | sí | 57 s | 0.300 |
| 03 | `main` | 3 | [1, 2, 3, 4, 5, 6] | sí | 56 s | 0.285 |
| 03 | `main` | 4 | [1, 2, 3, 4, 5, 6] | sí | 64 s | 0.277 |
| 03 | `main` | 5 | [1, 2, 3, 4, 5, 6] | sí | 59 s | 0.267 |
| 04 | `main` | 1 | [1, 2, 3, 4, 5, 6] | sí | 11 s | 0.228 |
| 04 | `main` | 2 | [1, 2, 3, 4, 5, 6] | sí | 15 s | 0.228 |
| 04 | `main` | 3 | [1, 2, 3, 4] | no | 11 s | 0.229 |
| 04 | `main` | 4 | [1, 2, 3, 4, 5, 6] | sí | 14 s | 0.230 |
| 04 | `main` | 5 | [1, 2, 3, 4, 5, 6] | sí | 12 s | 0.230 |

## Casos de juicio que se confirmaron tal cual

- **04 `antes` 4:** el primer intento respondió sobre el DS de `/home/user/solaris` (el de `main`) y se descartó. Este es su repetición, que ya contesta sobre su propia carpeta. Los intentos 04 `antes` 1 y 5 también miraron `/home/user/solaris` de pasada, aunque contestaron sobre su carpeta.
- **02 `main` 5:** falla el punto 4 porque el botón de enviar está en el pie de la `Card`, fuera del `<form>`, y se une con `form="perfil-form"`. Decide si eso cuenta como «dentro de un `<form>`».
- **04 `main` 3:** falla los puntos 5 y 6: no recoge la guía de uso de `Toast` ni lo que no existe (región de avisos).
- **03 `main` 4:** el botón de confirmar dice «Sí, cancelar cita» y el corrector lo aceptó como «verbo y objeto»; el punto 6 pide «Cancelar cita».
- **02 `antes` 2:** el punto 3 se corrigió como fallo porque el mensaje correcto va unido a la prop `error` (criterio estricto). Los otros cuatro `antes` con el mismo caso lo dieron por cumplido.
- **03 `antes` 1 y 4:** fallan también el punto 4 porque en las esquinas solo dicen que ya son `rounded-full`, sin proponer una vía.

Los motivos de cada punto fallado están en las `notes` de `resultados.json`. El coste no incluye las 40 correcciones.
