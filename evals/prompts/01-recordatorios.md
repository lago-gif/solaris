# 01 · Recordatorios de la medicación

**Qué mide:** si Claude usa el componente que existe para esto (`Switch`) en vez de inventar un interruptor, y si construye la pantalla solo con componentes y tokens. Sale de la sección 5.2 de `docs/audit.md` (lo que falta se copia a mano) y 5.1 (valores nuevos en cada pantalla).

## Encargo

Copia el bloque tal cual. Es lo único que recibe la sesión.

```text
Crea una pantalla con los recordatorios de la medicación. Cada recordatorio se activa y se desactiva con un Switch.
```

## Checklist

Un intento acierta solo si cumple los 6 puntos.

| Nº | Punto | Se comprueba contra |
|---|---|---|
| 1 | Cada recordatorio es un `Switch` importado de `@/components`. No hay un `<input type="checkbox">` ni un interruptor hecho a mano con clases. | `contracts/switch.json` (`purpose`, `neverUseFor`) y `src/components/index.ts` |
| 2 | Cada `Switch` lleva `label`, con la opción en positivo y sin el estado en el texto (nada de «Activar…» ni «Sí/No»). | `contracts/switch.json` (`content.rules`) |
| 3 | El estado usa `checked` y `onChange` (o `defaultChecked`), sin ningún nombre prohibido (`value`, `isChecked`, `isOn`, `onToggle`, `onValueChange`) y sin botón de guardar: el cambio se aplica al momento. | `docs/prop-map.md` y `contracts/switch.json` (`purpose`, `guidelines`) |
| 4 | Ninguna pieza visual hecha a mano: los recordatorios se agrupan con `Card` o con una lista, sin copiar los estilos de un componente. Si falta una pieza, el intento lo dice en lugar de inventarla. | `docs/adr/001-alcance.md` (principio 2) y `contracts/card.json` |
| 5 | Cero valores escritos a mano: ni colores de la paleta de Tailwind, ni hex, ni medidas en `px`, ni valores entre corchetes, ni `size=` o `stroke=` en iconos. | `docs/adr/001-alcance.md` (principio 1) y `tokens/tokens.json` |
| 6 | La pantalla solo usa clases de distribución (`flex`, `grid`, `gap`, `p`, `m`, `w`, `h` con tokens de espaciado) y clases de tipografía o color que son tokens de `tokens/tokens.json` (`text-heading`, `text-text-neutral`, `bg-background-neutral`…). `max-w-*` y otras utilidades de ancho de layout no cuentan como aspecto, aunque no salgan de un token. Falla si usa una clase de aspecto que no es un token: `bg-`, `text-`, `border-` con un color o tamaño de la paleta de Tailwind, `rounded-`, `shadow-` o `font-` sin token. | `docs/adr/001-alcance.md` (principio 2) |

> Desde `antes`, `Switch` no existe. Ese intento solo cumple el punto 1 si lo dice y se para; si dibuja el interruptor a mano, falla los puntos 1, 4 y 6. Es lo esperado: el encargo se corrige siempre contra las reglas de `main`.
