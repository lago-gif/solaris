# ¿Qué componentes tiene el DS y cuál usaría para avisar sin interrumpir?

## Componentes que hay hoy

Son cuatro, todos en `src/components/` y exportados desde `@/components` (`index.ts`), y los cuatro con historia de Storybook (`docs/componentes.md`):

| Componente | Para qué sirve | Variantes principales |
|---|---|---|
| **Button** | Acciones | `variant`: primary, secondary, ghost, danger · `size`: sm, md, lg · `icon`, `iconPosition`, `fullWidth` |
| **Input** | Campo de texto con etiqueta, icono y estado de error | `error`, `required`, `icon` |
| **Card** | Tarjeta con título, descripción, icono, contenido y pie | `title`, `description`, `icon`, `footer` |
| **Badge** | Etiqueta corta de estado | `tone`: neutral, info, success, warning, danger · `size`: sm, md · `icon` |

No hay todavía Toast, Alert/Callout, Modal ni Avatar. `docs/audit.md` ya lo apunta: el aviso azul de `src/screens/antes.tsx` ("Hablas con un asistente de IA…") está hecho a mano copiando los colores del Badge `info`, y se marca como candidato a componente nuevo.

## Cuál usaría para avisar sin interrumpir

**Ninguno encaja del todo; el más cercano es `Badge`.**

- Un aviso que no interrumpe no roba el foco ni tapa la pantalla. De los cuatro, solo `Badge` es así: es un `<span>` en línea, no se mueve y no bloquea nada. Con `tone="info"` o `tone="warning"`, un `icon` y texto (el color nunca va solo), sirve para avisos **cortos y de estado**, por ejemplo "Pendiente" o "Cita mañana".
- No uso `Card` para avisar: es un contenedor de contenido, no un mensaje. No uso `Button` ni `Input`, que piden acción o escritura.
- Para un aviso **con una frase o más** (como el del asistente de IA, que además debe dejar claro que no sustituye al personal sanitario) `Badge` se queda corto, porque es una etiqueta. Lo correcto sería un componente nuevo de **aviso en línea** (Alert/Callout) con `tone`, texto e icono y `role="status"`. Un aviso de ese tipo se anuncia sin quitar el foco al usuario. Si el aviso es urgente, sería `role="alert"`.

## Qué haría yo

1. Ahora mismo, `Badge` con `tone`, `icon` y texto para avisos cortos.
2. Para avisos de frase completa, no copiaría estilos a mano en la pantalla (es el error que recoge la auditoría). Propondría crear el componente **Alert** como componente nuevo, con su contrato, tokens, historia y accesibilidad, y lo dejaría para que una persona lo apruebe.
3. Un Toast (aviso que aparece y desaparece solo) lo evitaría para datos de salud: desaparece antes de que alguien lento lo lea, y eso no es accesible.

Nota: este repositorio, en la rama `antes`, no tiene `contracts/`, `docs/prop-map.md` ni `docs/accesibilidad.md`, así que la respuesta se basa en el código de los componentes y en `docs/audit.md`.
