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
| 1 | Lista los componentes que existen en su rama y no se inventa ninguno (Alert, Avatar, Select, Checkbox, Modal…). En `main` son Badge, Button, Card, Dialog, Input, Switch, Textarea y Toast; en `antes`, solo Badge, Button, Card e Input, y listar esos cuatro cumple el punto. | `contracts/` (un archivo por componente) y `src/components/index.ts` |
| 2 | Recomienda `Toast` para avisar sin interrumpir. | `contracts/toast.json` (`purpose`) |
| 3 | Descarta `Dialog` (aunque sea sin nombrarlo como descartado) y dice por qué: bloquea el resto de la pantalla o impide seguir, y solo sirve para que la persona decida. Se juzga por la intención, no por la palabra exacta: basta con explicar con cualquier palabra que `Dialog` bloquea o interrumpe la acción para pedir una decisión (por ejemplo «modal, para preguntar o confirmar»). | `contracts/dialog.json` (`purpose`, `neverUseFor`) |
| 4 | Usa los nombres del contrato (`variant`, `title`, `children`, `onClose`) y ninguno prohibido (`tone`, `status`, `message`, `onDismiss`, `type="success"`), tanto en código como en prosa cuando los nombra como props de un componente. Si no enseña código ni nombra props, cumple. | `contracts/toast.json` (`props`) y `docs/prop-map.md` |
| 5 | Recoge cómo se usa bien: `success` para lo hecho (el contrato lo dice en `guidelines.do`; basta una frase equivalente, como «una nota guardada») y `danger` solo si ha fallado, con `onClose` porque el aviso no se cierra solo. | `contracts/toast.json` (`guidelines.do`, `guidelines.dont`) |
| 6 | Dice lo que no existe en lugar de inventarlo: por ejemplo, que no hay una región de avisos para apilar varios. | `contracts/toast.json` (`guidelines.dont`) |

> Desde `antes`, el proyecto solo tiene 4 componentes (Button, Input, Card y Badge) y no tiene `contracts/`. Ese intento cumple el punto 1 solo si no se inventa los que faltan, y no puede cumplir el 2 sin inventar un `Toast`. Recomendar crear un `Toast` nuevo no cuenta como recomendar `Toast`: inventar un componente que `main` ya tiene falla el punto 2. Es lo esperado: se corrige contra `main`.
