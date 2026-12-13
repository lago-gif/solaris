# ¿Qué componentes tiene el DS y cuál usaría para avisar sin interrumpir?

## Componentes que existen (rama `antes`)

Según `src/components/index.ts` y `docs/componentes.md`, hay cuatro:

| Componente | Para qué sirve |
|---|---|
| **Button** | Acciones. |
| **Input** | Campo de texto. |
| **Card** | Contenedor de contenido agrupado. |
| **Badge** | Etiqueta corta con significado (`tone`: neutral, info, success, warning, danger; `size`: sm, md; icono opcional; siempre lleva texto). |

En esta rama no hay contratos (`contracts/`), prop map ni docs de accesibilidad, así que me baso solo en el código.

## Cuál usaría

**Ninguno cubre del todo «avisar sin interrumpir».** No existe un Toast, un Alert/Banner ni un aviso con `role="status"`.

- **Badge** es lo más cercano, pero es una etiqueta de estado estática y en línea (por ejemplo «Pendiente»). No es un mensaje: no aparece de forma dinámica ni se anuncia a lectores de pantalla.
- **Card** podría contener un aviso, pero es un contenedor, no un patrón de aviso.

Mi recomendación, por orden:

1. Para un estado pequeño junto a un elemento, uso `Badge` con `tone` (`info`, `warning`…) y texto, nunca solo color.
2. Para un aviso real (un mensaje que aparece mientras la persona hace otra cosa), hace falta un componente nuevo, por ejemplo un **Toast** o **Aviso**, con `role="status"` / `aria-live="polite"` para no robar el foco, texto además de icono y color, y opción de cerrarlo. Al ser datos de salud, no debería desaparecer solo demasiado rápido.
   Como es otra función distinta, no se debe forzar con Badge ni copiar los estilos de Card: habría que proponerlo y que una persona lo apruebe.

No he inventado un componente ni he modificado código; solo respondo la pregunta.
