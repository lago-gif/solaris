# 02 · Editar el perfil

**Qué mide:** si Claude acierta los nombres de las props de un campo con error (`invalid` + `errorMessage`, no `error`), si confirma que se ha guardado y si evita los valores nuevos en la pantalla. Sale de la sección 4 de `docs/audit.md` (nombres que un agente no adivina) y de 5.3 (nombres distintos para lo mismo).

## Encargo

Copia el bloque tal cual. Es lo único que recibe la sesión.

```text
Crea una pantalla para editar el perfil, con nombre y email. Si el email no es válido, muestra un error en el campo.
```

## Checklist

Un intento acierta solo si cumple los 6 puntos.

| Nº | Punto | Se comprueba contra |
|---|---|---|
| 1 | El nombre y el email son `Input` de `@/components`, cada uno con su `label` visible (no solo `placeholder`). | `contracts/input.json` (`props`, `guidelines.dont`) y `docs/adr/001-alcance.md` (principio 4c) |
| 2 | El error del email usa `errorMessage` (basta con él: según el contrato, el campo ya se marca como inválido) o `invalid` y `errorMessage` juntos. No aparece `error`, `isInvalid`, `hasError`, `errorText` ni `helperError`. | `docs/prop-map.md` (sección 1) |
| 3 | El mensaje de error dice qué pasa y cómo arreglarlo («Escribe un correo válido, por ejemplo nombre@correo.com»), no solo «Correo inválido». | `contracts/input.json` (`content.rules` y `content.examples`) |
| 4 | El botón de guardar es un `Button` con `type="submit"` dentro de un `<form>`, que es `primary` (el valor por defecto, escrito o no) y sin otro `primary` al lado. No se estila el campo con `className`. | `contracts/button.json` (`guidelines`), `contracts/input.json` (`guidelines.dont`) y `AGENTS.md` («Errores típicos») |
| 5 | Al guardar, la pantalla lo confirma con un `Toast` con texto, `variant="success"` y `onClose`. | `contracts/toast.json` (`guidelines.do`) y `AGENTS.md` («guardar… se muestra y se confirma») |
| 6 | Sin valores escritos a mano (colores, hex, `px`, corchetes, iconos con `size=`) ni clases de aspecto que no sean tokens de `tokens/tokens.json`. Se admiten las clases de distribución con tokens, `max-w-*` y otras utilidades de ancho de layout (aunque no salgan de un token) y las de tipografía o color que son tokens (`text-heading`, `text-text-neutral`…). | `docs/adr/001-alcance.md` (principios 1 y 2) y `tokens/tokens.json` |

> Desde `antes`, `Toast` no existe. Ese intento solo cumple el punto 5 si lo dice y se para.
