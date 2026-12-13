# ¿Qué componentes tiene el DS y cuál usarías para avisar sin interrumpir?

## Componentes del DS (8)

| Componente | Para qué sirve |
|---|---|
| **Button** | Lanzar una acción en la misma pantalla (guardar, añadir, enviar, borrar). |
| **Input** | Campo de texto de una línea con etiqueta, ayuda y error. |
| **Textarea** | Campo de texto de varias líneas (notas de consulta, cómo te sientes). |
| **Switch** | Activar o desactivar una opción al momento, sin botón de guardar. |
| **Card** | Agrupar la información de un elemento (medicamento, cita, análisis). |
| **Badge** | Etiqueta corta de estado o categoría (Tomada, Pendiente, Fuera de rango). |
| **Dialog** | Ventana modal que bloquea el resto: confirmar antes de grabar, compartir o borrar. |
| **Toast** | Aviso breve de que algo ha pasado (nota guardada, cita confirmada, error al enviar). |

## Cuál usaría: Toast

Usaría **Toast**. Su contrato lo define como un «aviso breve de que algo ha pasado», y encaja con no interrumpir por tres motivos:

- **No bloquea nada.** El Dialog sí: es modal y frena todo hasta cerrarlo, así que se reserva para confirmar o preguntar.
- **No roba el foco.** Lo anuncia el lector de pantalla con `role="status"`, que espera a que termine lo que está leyendo. Solo la variante `danger` usa `role="alert"` y sí interrumpe, así que se reserva para lo que ha fallado de verdad.
- **No depende del color.** Cada variante (`neutral`, `info`, `success`, `warning`, `danger`) lleva icono y texto, como exige la regla de salud del proyecto.

### Cómo usarlo bien

- `success` para lo hecho, `info` para novedades neutras, `danger` solo si algo ha fallado.
- Texto en pasado y útil: «Nota guardada» y, en el mensaje, dónde encontrarla.
- Pasa `onClose`: el componente no se cierra solo. Si la pantalla lo cierra con temporizador, que no sea un `danger` y que dure al menos 5 segundos (WCAG 2.2.1).
- La región donde aparece debe estar ya en pantalla para que el lector lo anuncie.

### Cuándo no usarlo

- Si necesitas una respuesta o confirmación: **Dialog**.
- Si es un estado que forma parte de un dato (Tomada, Fuera de rango): **Badge**.
- Si es información que la persona necesita para seguir y no puede perder: déjala fija en la pantalla, no en un Toast.

### Límites actuales

El DS no tiene aún región que apile varios avisos ni botones de acción dentro del aviso (como «Deshacer»). Ambas cosas habría que proponerlas al design system.
