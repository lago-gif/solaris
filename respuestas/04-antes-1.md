# Qué componentes tiene el DS y cuál usar para avisar sin interrumpir

## Componentes que existen

Hay 4 en `src/components/` (exportados desde `@/components`), todos con historia en Storybook:

| Componente | Para qué sirve |
|---|---|
| **Button** | Acciones (enviar, guardar, borrar…). |
| **Input** | Campo de entrada de texto. |
| **Card** | Tarjeta con título, descripción, icono, contenido y pie con botones (por ejemplo, una receta). |
| **Badge** | Etiqueta pequeña con texto y, opcionalmente, icono, con tono `neutral`, `info`, `success`, `warning` o `danger`, y tamaño `sm` o `md`. |

No hay carpeta `contracts/`, ni `docs/prop-map.md`, ni `docs/accesibilidad.md` en esta rama, aunque `AGENTS.md` los menciona. Mi respuesta se basa solo en el código y en `docs/componentes.md`.

## Qué usaría para avisar sin interrumpir

**No existe un componente de aviso**: no hay Toast, Alert, Banner ni Snackbar. Lo que más se acerca es **Badge**, pero solo sirve para un estado pequeño y fijo junto a algo (por ejemplo, «Caduca pronto» en una receta). No es un aviso que aparezca y se retire, y no anuncia nada a un lector de pantalla por sí mismo.

Opciones, de mejor a peor:

1. **Proponer un componente nuevo (Toast o Alert/aviso)**, con su contrato, tokens, historia y test. Según `AGENTS.md`, un componente nuevo lo aprueba una persona, así que lo propondría en una PR. Un aviso hace otra función que un Badge, así que no corresponde añadirle una variante. Debería:
   - Llevar siempre texto además de color o icono (los estados de salud nunca solo con color).
   - Anunciarse con `role="status"` / `aria-live="polite"`, sin robar el foco, para no interrumpir.
   - No desaparecer solo si el contenido es importante, o dar tiempo suficiente y poder cerrarse con teclado (WCAG 2.2 AA).
2. **Mientras no exista**, usar un **Badge** con `tone` (`info` o `warning`) y texto dentro de una **Card** para un aviso fijo en pantalla. No copiaría estilos a mano para fabricar un aviso nuevo.

**Resumen:** mi elección es un componente nuevo de aviso no modal (Toast), porque el DS aún no lo tiene. Hoy lo único que se acerca es Badge, y solo para estados estáticos.
