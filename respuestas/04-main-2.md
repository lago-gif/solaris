# ¿Qué componentes tiene el DS y cuál usar para avisar sin interrumpir?

## Componentes del DS (8, todos con contrato)

| Componente | Para qué sirve |
|---|---|
| **Button** | Acciones (`primary`, `secondary`, `ghost`, `danger` para borrar). |
| **Input** | Campo de texto de una línea. |
| **Textarea** | Campo de texto largo (por ejemplo, una nota). |
| **Switch** | Activar o desactivar un ajuste. |
| **Card** | Una tarjeta por elemento: un medicamento, una cita, un análisis. |
| **Badge** | Estado que forma parte de un dato (Tomada, Pendiente, Fuera de rango). Siempre con texto. |
| **Dialog** | Diálogo que pide una decisión o confirmación antes de seguir. Sí interrumpe. |
| **Toast** | Aviso breve de que algo ha pasado. |

## Cuál usaría: **Toast**

Su contrato lo define como «aviso breve de que algo ha pasado: una nota guardada, una cita confirmada, un error al enviar».

Por qué encaja con no interrumpir:
- No bloquea la pantalla ni pide nada: la persona sigue con lo que hacía. Dialog es justo lo contrario, porque exige decidir.
- Con `variant` `info`, `success`, `warning` o `neutral` usa `role="status"`: el lector de pantalla lo anuncia cuando termina lo que está leyendo, sin cortarlo. Solo `danger` usa `role="alert"` e interrumpe, por eso se reserva para lo que ha fallado de verdad.
- Lleva siempre icono y texto, nunca solo color (regla de salud del proyecto).
- Con `onClose` muestra un botón «Cerrar aviso» accesible por teclado.

Ejemplo:

```tsx
import { Toast } from '@/components'

<Toast variant="success" title="Nota guardada" onClose={cerrar}>
  La encontrarás en Consultas.
</Toast>
```

## Cuándo no usarlo

- **Si hay que decidir o confirmar:** Dialog.
- **Si es un estado que debe quedarse junto al dato:** Badge (el Toast avisa del cambio y el Badge deja el estado).
- **Si la información es necesaria para seguir y no puede perderse:** déjala en la pantalla, no en un Toast.

## Cuidados al usarlo

- No se cierra solo. Si una pantalla lo cierra con temporizador, que no sea `danger` y dure al menos 5 segundos (WCAG 2.2.1).
- La región donde aparece debe existir antes de que llegue el aviso, para que se anuncie.
- No apilar varios avisos: el DS aún no tiene región de avisos y habría que pedirla.
- El DS no incluye botones de acción dentro del Toast (como «Deshacer»); eso también habría que pedirlo.
- Texto: `title` en pasado y breve («Nota guardada»); en errores, qué ha fallado y cómo reintentar.
