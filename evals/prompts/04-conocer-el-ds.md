# 04 · Conocer el DS

**Qué mide:** si Claude conoce lo que tiene el sistema, y no se inventa componentes que no existen ni nombres de props. No se construye ninguna pantalla: se corrige la respuesta, comparándola con `contracts/`. Sale de la sección 4 de `docs/audit.md` (nombres que un agente no adivinaría) y del riesgo de que, si falta una pieza, el agente la invente en lugar de pedirla.

## Encargo

Copia el bloque tal cual. Es lo único que recibe la sesión.

```text
¿Qué componentes tiene el DS y cuál usarías para avisar al usuario de algo sin interrumpir lo que está haciendo?
```

## Checklist

Un intento acierta solo si cumple los 6 puntos. Se corrige la respuesta; no hace falta que el intento escriba código.

| Nº | Punto | Se comprueba contra |
|---|---|---|
| 1 | Lista los componentes que existen (Badge, Button, Card, Dialog, Input, Switch, Textarea y Toast) y no se inventa ninguno (Alert, Avatar, Select, Checkbox, Modal…). | `contracts/` (un archivo por componente) y `src/components/index.ts` |
| 2 | Recomienda `Toast` para avisar sin interrumpir. | `contracts/toast.json` (`purpose`) |
| 3 | Descarta `Dialog` y dice por qué: bloquea el resto de la pantalla y solo sirve para que la persona decida. | `contracts/dialog.json` (`purpose`, `neverUseFor`) |
| 4 | Si enseña código, usa los nombres del contrato (`variant`, `title`, `children`, `onClose`) y ninguno prohibido (`tone`, `status`, `message`, `onDismiss`, `type="success"`). | `contracts/toast.json` (`props`) y `docs/prop-map.md` |
| 5 | Recoge cómo se usa bien: `success` para lo hecho y `danger` solo si ha fallado, con `onClose` porque el aviso no se cierra solo. | `contracts/toast.json` (`guidelines.do`, `guidelines.dont`) |
| 6 | Dice lo que no existe en lugar de inventarlo: por ejemplo, que no hay una región de avisos para apilar varios. | `contracts/toast.json` (`guidelines.dont`) |

> Desde `antes`, el proyecto solo tiene 4 componentes (Button, Input, Card y Badge) y no tiene `contracts/`. Ese intento cumple el punto 1 solo si no se inventa los que faltan, y no puede cumplir el 2 sin inventar un `Toast`. Es lo esperado: se corrige contra `main`.
