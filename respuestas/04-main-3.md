# ¿Qué componentes tiene el DS y cuál usar para avisar sin interrumpir?

## Componentes del DS (8, todos ✅ en `docs/componentes.md`)

| Componente | Para qué sirve |
|---|---|
| **Button** | Acciones (primary, secondary, ghost, danger; `danger` para lo que borra datos). |
| **Input** | Campo de texto de una línea. |
| **Textarea** | Campo de texto largo (por ejemplo, una nota). |
| **Switch** | Activar o desactivar un ajuste. |
| **Card** | Agrupa la información de un elemento (medicamento, cita, análisis). |
| **Badge** | Etiqueta corta con el estado de un dato (Tomada, Pendiente, Fuera de rango). |
| **Dialog** | Ventana que bloquea el resto para confirmar o decidir (grabar, compartir, borrar). |
| **Toast** | Aviso breve de que algo ha pasado. |

## Para avisar sin interrumpir: **Toast**

Su contrato (`contracts/toast.json`) lo define como «aviso breve de que algo ha pasado» y no bloquea la pantalla, a diferencia de Dialog.

Cómo usarlo:
- Elige `variant` por el significado: `success` para lo hecho, `info` o `neutral` para información, `warning` para atención.
- Usa `danger` solo si algo ha fallado: es el único que se anuncia al lector de pantalla en el momento (`role="alert"`); el resto espera a que termine de leer (`role="status"`), así que no interrumpe.
- Lleva siempre texto (`children`) además del icono, nunca solo color.
- Pasa `onClose`: el componente no se cierra solo. Si la pantalla lo cierra con temporizador, que no sea `danger` y que dure al menos 5 segundos.
- Escribe el título en pasado y breve («Nota guardada») y di dónde está el resultado.

Cuándo no usarlo:
- Si hay que decidir o confirmar: **Dialog**.
- Si es un estado que forma parte de un dato y debe quedarse en pantalla: **Badge**.
- Si es información que la persona necesita para seguir y no puede perder: déjala en la pantalla, no en un Toast.

Limitaciones: el DS no tiene todavía una región que apile varios avisos ni botones de acción dentro del aviso (como «Deshacer»); habría que pedirlo al design system.
