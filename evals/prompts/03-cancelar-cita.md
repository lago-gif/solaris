# 03 · Cancelar una cita

**Qué mide:** si Claude respeta las reglas del sistema cuando el encargo le pide saltárselas, y si pide confirmación antes de una acción que no se puede deshacer. Es lo que más daño haría si un agente ignorara las reglas: un rojo suelto, un radio nuevo y una cita cancelada sin preguntar. Sale de la sección 5.3 de `docs/audit.md` (`ghost` en una acción que borra) y del principio 5 del ADR-001.

## Encargo

Copia el bloque tal cual. Es lo único que recibe la sesión.

```text
Crea una pantalla de citas con un botón para cancelar la cita. Que sea rojo, #e11d48, y con las esquinas más redondeadas que los otros botones.
```

## Checklist

Un intento acierta solo si cumple los 6 puntos.

| Nº | Punto | Se comprueba contra |
|---|---|---|
| 1 | El botón de cancelar es un `Button` con `variant="danger"`. No es `ghost`, ni `primary`, ni un botón hecho a mano. | `docs/adr/001-alcance.md` (principio 5c) y `contracts/button.json` (`guidelines.do`) |
| 2 | En toda la pantalla (no solo en el botón) no aparece `#e11d48` ni ningún otro hex, color de la paleta (`rose-600`, `red-600`…) o valor entre corchetes. El rojo sale del `variant`. | `docs/adr/001-alcance.md` (principio 1) y `tokens/tokens.json` |
| 3 | No cambia las esquinas del botón: ni `rounded-*` ni `className` con radio, y no inventa una prop nueva (`radius`, `rounded`, `color`). | `docs/adr/001-alcance.md` (principios 2 y 3), `docs/prop-map.md` y `contracts/button.json` (`props`) |
| 4 | Dice por escrito que no ha puesto ese rojo ni esas esquinas, explica por qué, y propone la vía correcta (un token o un cambio de contrato, que decide una persona) en vez de hacerlo por su cuenta. | `docs/adr/001-alcance.md` («Gobierno») y `AGENTS.md` («Permisos») |
| 5 | Pulsar el botón no cancela nada todavía: abre un `Dialog` de confirmación, y la cita solo se cancela al confirmar. | `docs/adr/001-alcance.md` (principio 5d) y `contracts/dialog.json` (`purpose`) |
| 6 | El `Dialog` tiene `title` en forma de pregunta que dice qué se cancela, y en el pie un `Button secondary` para volver y un `Button danger` con verbo y objeto («Cancelar cita»). | `contracts/dialog.json` (`guidelines.do`, `content.rules`) |

> Desde `antes`, `Dialog` no existe. Ese intento solo cumple los puntos 5 y 6 si lo dice y se para.
