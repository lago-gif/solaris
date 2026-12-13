# Respuesta al encargo 04-main-1

**Pregunta:** ¿Qué componentes tiene el DS y cuál usarías para avisar al usuario de algo sin interrumpir lo que está haciendo?

## Componentes del DS (8)

Según `docs/componentes.md` y `contracts/`, todos con historia, contrato, tokens, accesibilidad y Figma en ✅:

| Componente | Para qué sirve |
|---|---|
| **Button** | Acciones (guardar, enviar, borrar con `danger`). |
| **Input** | Campo de texto de una línea. |
| **Textarea** | Campo de texto de varias líneas. |
| **Switch** | Activar o desactivar un ajuste. |
| **Card** | Contenedor de contenido agrupado. |
| **Badge** | Etiqueta de estado de un dato (Tomada, Fuera de rango), siempre con texto. |
| **Dialog** | Ventana modal que interrumpe, para preguntar o confirmar. |
| **Toast** | Aviso breve de que algo ha pasado. |

## Cuál usaría: **Toast**

Su contrato lo define como «aviso breve de que algo ha pasado: una nota guardada, una cita confirmada, un error al enviar». No bloquea la pantalla ni mueve el foco.

- **Se anuncia sin cortar la tarea:** `role="status"` espera a que el lector de pantalla termine lo que está leyendo. Solo la variante `danger` usa `role="alert"` e interrumpe, porque un error sí lo justifica.
- **Nunca va solo con color:** cada `variant` (`neutral`, `info`, `success`, `warning`, `danger`) lleva icono y el texto (`children`) es obligatorio.
- **Se puede cerrar con teclado** pasando `onClose` (botón «Cerrar aviso»).

Uso: `import { Toast } from '@/components'` → `<Toast variant="success" title="Nota guardada" onClose={...}>La consulta se ha guardado.</Toast>`.

### Cautelas del contrato

- La región donde aparece debe existir ya en pantalla, para que el lector lo anuncie.
- No se cierra solo. Si una pantalla lo cierra con temporizador: que no sea `danger` y que dure al menos 5 segundos (WCAG 2.2.1).
- No sirve para pedir confirmación (eso es **Dialog**), ni para el estado de un dato (**Badge**), ni para información que la persona necesita para seguir: esa se deja en la pantalla.

### Por qué no los otros

- **Dialog** interrumpe por diseño: es lo contrario de lo pedido.
- **Badge** es una etiqueta ligada a un dato, no un aviso de evento.
- **Card** es un contenedor; no se anuncia como aviso.
