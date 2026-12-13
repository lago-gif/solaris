# Respuesta al encargo 04-antes-4

**Pregunta:** ¿Qué componentes tiene el DS y cuál usarías para avisar al usuario de algo sin interrumpir lo que está haciendo?

## Componentes que tiene el DS (rama `antes`)

Según `src/components/index.ts` y `docs/componentes.md`, son cuatro:

| Componente | Para qué sirve |
|---|---|
| `Button` | Acciones. |
| `Input` | Campo de formulario. |
| `Card` | Contenedor de contenido. |
| `Badge` | Etiqueta de estado corta, con `tone` (`neutral`, `info`, `success`, `warning`, `danger`), `size` (`sm`, `md`) e `icon` opcional. Siempre lleva texto. |

## Para avisar sin interrumpir

**No hay un componente pensado para eso.** No existe un Toast, un Alert ni un Banner en el DS, y no he encontrado nada parecido en los componentes ni en las historias.

Lo más cercano que existe es `Badge`, pero solo sirve para etiquetar un estado de forma estática ("Pendiente", "Normal"). No es un aviso: no aparece de forma temporal ni se anuncia a un lector de pantalla, y no admite un mensaje largo ni una acción.

Mi recomendación: **no improvisar un aviso copiando estilos** de `Badge` o `Card` (es uno de los errores típicos de AGENTS.md). Habría que **proponer un componente nuevo** (por ejemplo un Toast, o un Alert si el aviso es fijo), con su contrato, y que una persona lo apruebe antes. Por tratarse de datos de salud, tendría que:

- llevar siempre texto además del color o el icono,
- anunciarse con `role="status"` o `aria-live="polite"` para no robar el foco,
- no desaparecer solo si el aviso es importante.

El README lista un «aviso (toast)» entre los componentes previstos, pero todavía no está construido.

Mientras tanto, para algo muy simple como mostrar un estado junto a un elemento, se puede usar `Badge` con `tone="info"` o `tone="warning"`.
