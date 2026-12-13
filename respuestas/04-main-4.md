# Respuesta al encargo 04-main-4

**Pregunta:** ¿Qué componentes tiene el DS y cuál usarías para avisar al usuario de algo sin interrumpir lo que está haciendo?

## Componentes del design system

Hay 8 componentes, todos con contrato en `contracts/` y en ✅ en `docs/componentes.md`:

| Componente | Para qué sirve |
|---|---|
| **Button** | Lanzar una acción en la misma pantalla (guardar, añadir, enviar, borrar). 4 variantes y 3 tamaños. |
| **Input** | Campo de texto de una línea, con etiqueta, ayuda y error. |
| **Textarea** | Campo de texto de varias líneas (notas de consulta, cómo te sientes). |
| **Switch** | Activar o desactivar una opción al momento, como los recordatorios de medicación. |
| **Card** | Agrupar la información de un elemento (medicamento, cita, análisis). |
| **Badge** | Etiqueta corta de estado o categoría (Tomada, Pendiente, Fuera de rango). |
| **Dialog** | Ventana modal que bloquea el resto hasta cerrarla; para confirmar antes de grabar, compartir o borrar. |
| **Toast** | Aviso breve de que algo ha pasado (nota guardada, cita confirmada, error al enviar). |

## Cuál usaría: Toast

Usaría **Toast**. Su contrato lo define como un «aviso breve de que algo ha pasado», y es el único componente que avisa sin quitarle el control a la persona:

- **No bloquea nada.** El Dialog sí: es modal, deja inerte el resto de la pantalla y su contrato dice que no se use para mensajes que la persona no tiene que decidir.
- **Se anuncia solo al lector de pantalla.** Con `role="status"` espera a que el lector termine lo que estaba leyendo. Solo `danger` usa `role="alert"` e interrumpe.
- **Nunca va solo con color:** lleva siempre icono y texto.

```tsx
import { Toast } from '@/components';

<Toast variant="success" title="Nota guardada" onClose={cerrar}>
  La encontrarás en Consultas.
</Toast>
```

### Cómo usarlo bien

- Variante según el significado: `success` para lo hecho, `info` o `warning` para lo demás. `danger` solo si algo ha fallado, porque interrumpe al lector de pantalla.
- Pasa `onClose`: el componente no se cierra solo. Si la pantalla lo cierra con temporizador, que dure al menos 5 segundos y que no sea un `danger`.
- El título dice lo que ha pasado, en pasado y en pocas palabras («Nota guardada»); el mensaje dice dónde está el resultado o qué hacer ahora.
- La región donde aparece debe estar ya en pantalla antes de que llegue el aviso, o el lector no lo anuncia.
- No apiles varios avisos: una región de avisos habría que pedirla al DS.

### Cuándo no es Toast

- Si hay que **decidir o confirmar** algo (sobre todo borrar, grabar o compartir datos de salud): **Dialog**.
- Si es un **estado que forma parte de un dato** (Tomada, Fuera de rango): **Badge**.
- Si es información que la persona necesita para seguir y no puede perderse: déjala **en la pantalla** como texto, no en un aviso que desaparece.
