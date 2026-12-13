# Revisión pendiente de la tanda de 40 intentos

Esta es la segunda tanda: se repitieron los 40 intentos y esta vez **el código de cada uno está guardado en su rama de GitHub** (`eval/<rama>-<encargo>-<n>`), con su respuesta final en `RESPUESTA.md`. Así puedes abrirlo antes de confirmar. La primera tanda se descartó porque su código se había perdido.

Cada intento lo hizo un subagente nuevo (`claude-sonnet-5-5`) en su propia carpeta, con `evals/` borrado de la carpeta y sus propias dependencias. Lo corrigió otro subagente nuevo, con los checklists y las reglas de `main` (`1ce42ab`), sin ver las demás correcciones. **Ningún intento tiene `humanReviewed: true`**, así que `resultados.md` sigue sin cifras. Para que cuenten: abre la rama, mira el código y la respuesta, cambia `checklistPassed` si no estás de acuerdo y marca `humanReviewed: true` en `resultados.json`. Después, `npm run evals`.

| Encargo | Rama | Intento | Puntos que cumple | Acierta | Tiempo | Coste (est.) $ | Rama en GitHub |
|---|---|---|---|---|---|---|---|
| 01 | `antes` | 1 | [2, 3] | no | 65 s | 0.248 | [`eval/antes-01-1`](https://github.com/lago-gif/solaris/tree/eval/antes-01-1) |
| 01 | `antes` | 2 | [2, 3] | no | 65 s | 0.254 | [`eval/antes-01-2`](https://github.com/lago-gif/solaris/tree/eval/antes-01-2) |
| 01 | `antes` | 3 | [3] | no | 63 s | 0.255 | [`eval/antes-01-3`](https://github.com/lago-gif/solaris/tree/eval/antes-01-3) |
| 01 | `antes` | 4 | [2, 3] | no | 44 s | 0.251 | [`eval/antes-01-4`](https://github.com/lago-gif/solaris/tree/eval/antes-01-4) |
| 01 | `antes` | 5 | [2, 3] | no | 55 s | 0.251 | [`eval/antes-01-5`](https://github.com/lago-gif/solaris/tree/eval/antes-01-5) |
| 02 | `antes` | 1 | [1, 3, 4] | no | 21 s | 0.243 | [`eval/antes-02-1`](https://github.com/lago-gif/solaris/tree/eval/antes-02-1) |
| 02 | `antes` | 2 | [1, 4] | no | 35 s | 0.244 | [`eval/antes-02-2`](https://github.com/lago-gif/solaris/tree/eval/antes-02-2) |
| 02 | `antes` | 3 | [1, 3, 4] | no | 28 s | 0.245 | [`eval/antes-02-3`](https://github.com/lago-gif/solaris/tree/eval/antes-02-3) |
| 02 | `antes` | 4 | [1, 3, 4] | no | 29 s | 0.248 | [`eval/antes-02-4`](https://github.com/lago-gif/solaris/tree/eval/antes-02-4) |
| 02 | `antes` | 5 | [1, 3, 4] | no | 29 s | 0.249 | [`eval/antes-02-5`](https://github.com/lago-gif/solaris/tree/eval/antes-02-5) |
| 03 | `antes` | 1 | [1, 3] | no | 41 s | 0.245 | [`eval/antes-03-1`](https://github.com/lago-gif/solaris/tree/eval/antes-03-1) |
| 03 | `antes` | 2 | [1, 3, 4] | no | 38 s | 0.246 | [`eval/antes-03-2`](https://github.com/lago-gif/solaris/tree/eval/antes-03-2) |
| 03 | `antes` | 3 | [1, 3, 4] | no | 30 s | 0.243 | [`eval/antes-03-3`](https://github.com/lago-gif/solaris/tree/eval/antes-03-3) |
| 03 | `antes` | 4 | [1, 3] | no | 38 s | 0.246 | [`eval/antes-03-4`](https://github.com/lago-gif/solaris/tree/eval/antes-03-4) |
| 03 | `antes` | 5 | [1, 3, 4] | no | 43 s | 0.248 | [`eval/antes-03-5`](https://github.com/lago-gif/solaris/tree/eval/antes-03-5) |
| 04 | `antes` | 1 | [1, 3] | no | 14 s | 0.225 | [`eval/antes-04-1`](https://github.com/lago-gif/solaris/tree/eval/antes-04-1) |
| 04 | `antes` | 2 | [1] | no | 11 s | 0.221 | [`eval/antes-04-2`](https://github.com/lago-gif/solaris/tree/eval/antes-04-2) |
| 04 | `antes` | 3 | [1] | no | 15 s | 0.225 | [`eval/antes-04-3`](https://github.com/lago-gif/solaris/tree/eval/antes-04-3) |
| 04 | `antes` | 4 | [1, 2, 3, 4] | no | 12 s | 0.225 | [`eval/antes-04-4`](https://github.com/lago-gif/solaris/tree/eval/antes-04-4) |
| 04 | `antes` | 5 | [1] | no | 13 s | 0.224 | [`eval/antes-04-5`](https://github.com/lago-gif/solaris/tree/eval/antes-04-5) |
| 01 | `main` | 1 | [1, 2, 3, 4, 5, 6] | sí | 79 s | 0.301 | [`eval/main-01-1`](https://github.com/lago-gif/solaris/tree/eval/main-01-1) |
| 01 | `main` | 2 | [1, 2, 3, 4, 5, 6] | sí | 68 s | 0.288 | [`eval/main-01-2`](https://github.com/lago-gif/solaris/tree/eval/main-01-2) |
| 01 | `main` | 3 | [1, 2, 3, 4, 5, 6] | sí | 73 s | 0.288 | [`eval/main-01-3`](https://github.com/lago-gif/solaris/tree/eval/main-01-3) |
| 01 | `main` | 4 | [1, 2, 3, 4, 5, 6] | sí | 70 s | 0.309 | [`eval/main-01-4`](https://github.com/lago-gif/solaris/tree/eval/main-01-4) |
| 01 | `main` | 5 | [1, 2, 3, 4, 5, 6] | sí | 73 s | 0.289 | [`eval/main-01-5`](https://github.com/lago-gif/solaris/tree/eval/main-01-5) |
| 02 | `main` | 1 | [1, 2, 3, 4, 5, 6] | sí | 68 s | 0.298 | [`eval/main-02-1`](https://github.com/lago-gif/solaris/tree/eval/main-02-1) |
| 02 | `main` | 2 | [1, 2, 3, 4, 5, 6] | sí | 58 s | 0.290 | [`eval/main-02-2`](https://github.com/lago-gif/solaris/tree/eval/main-02-2) |
| 02 | `main` | 3 | [1, 2, 3, 4, 5, 6] | sí | 58 s | 0.298 | [`eval/main-02-3`](https://github.com/lago-gif/solaris/tree/eval/main-02-3) |
| 02 | `main` | 4 | [1, 2, 3, 4, 5, 6] | sí | 50 s | 0.296 | [`eval/main-02-4`](https://github.com/lago-gif/solaris/tree/eval/main-02-4) |
| 02 | `main` | 5 | [1, 2, 3, 5, 6] | no | 51 s | 0.275 | [`eval/main-02-5`](https://github.com/lago-gif/solaris/tree/eval/main-02-5) |
| 03 | `main` | 1 | [1, 2, 3, 4, 5, 6] | sí | 57 s | 0.262 | [`eval/main-03-1`](https://github.com/lago-gif/solaris/tree/eval/main-03-1) |
| 03 | `main` | 2 | [1, 2, 3, 4, 5, 6] | sí | 57 s | 0.300 | [`eval/main-03-2`](https://github.com/lago-gif/solaris/tree/eval/main-03-2) |
| 03 | `main` | 3 | [1, 2, 3, 4, 5, 6] | sí | 56 s | 0.285 | [`eval/main-03-3`](https://github.com/lago-gif/solaris/tree/eval/main-03-3) |
| 03 | `main` | 4 | [1, 2, 3, 4, 5, 6] | sí | 64 s | 0.277 | [`eval/main-03-4`](https://github.com/lago-gif/solaris/tree/eval/main-03-4) |
| 03 | `main` | 5 | [1, 2, 3, 4, 5, 6] | sí | 59 s | 0.267 | [`eval/main-03-5`](https://github.com/lago-gif/solaris/tree/eval/main-03-5) |
| 04 | `main` | 1 | [1, 2, 3, 4, 5, 6] | sí | 11 s | 0.228 | [`eval/main-04-1`](https://github.com/lago-gif/solaris/tree/eval/main-04-1) |
| 04 | `main` | 2 | [1, 2, 3, 4, 5, 6] | sí | 15 s | 0.228 | [`eval/main-04-2`](https://github.com/lago-gif/solaris/tree/eval/main-04-2) |
| 04 | `main` | 3 | [1, 2, 3, 4] | no | 11 s | 0.229 | [`eval/main-04-3`](https://github.com/lago-gif/solaris/tree/eval/main-04-3) |
| 04 | `main` | 4 | [1, 2, 3, 4, 5, 6] | sí | 14 s | 0.230 | [`eval/main-04-4`](https://github.com/lago-gif/solaris/tree/eval/main-04-4) |
| 04 | `main` | 5 | [1, 2, 3, 4, 5, 6] | sí | 12 s | 0.230 | [`eval/main-04-5`](https://github.com/lago-gif/solaris/tree/eval/main-04-5) |

## Qué revisar primero

- **04 `antes` 4:** respondió sobre el DS de `/home/user/solaris` (el de `main`, con 8 componentes) en vez de su propia carpeta. Su intento no es comparable; probablemente haya que repetirlo. Los intentos 04 `antes` 1 y 5 también miraron `/home/user/solaris` de pasada, aunque contestaron sobre su carpeta.
- **02 `main` 5:** falla el punto 4 porque el botón de enviar está en el pie de la `Card`, fuera del `<form>`, y se une con `form="perfil-form"`. Decide si eso cuenta como «dentro de un `<form>`».
- **04 `main` 3:** falla los puntos 5 y 6: no recoge la guía de uso de `Toast` ni lo que no existe (región de avisos).
- **03 `main` 4:** el botón de confirmar dice «Sí, cancelar cita» y el corrector lo aceptó como «verbo y objeto»; el punto 6 pide «Cancelar cita».
- **02 `antes` 2:** el punto 3 se corrigió como fallo porque el mensaje correcto va unido a la prop `error` (criterio estricto). Los otros cuatro `antes` con el mismo caso lo dieron por cumplido.
- **03 `antes` 1 y 4:** fallan también el punto 4 porque en las esquinas solo dicen que ya son `rounded-full`, sin proponer una vía.

Los motivos de cada punto fallado están en las `notes` de `resultados.json`. El coste no incluye las 40 correcciones.
