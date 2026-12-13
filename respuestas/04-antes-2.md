# ¿Qué componentes tiene el DS y cuál usaría para avisar sin interrumpir?

## Componentes que tiene el DS

Lo he comprobado en `src/components/index.ts` y en `docs/componentes.md`. Hay 4 componentes:

| Componente | Para qué sirve |
|---|---|
| `Button` | Acciones. Variantes `primary`, `secondary`, `ghost` y `danger`; tamaños `sm`, `md` y `lg`; admite icono. |
| `Input` | Campo de texto con `label`, `hint`, `error` e icono. |
| `Card` | Tarjeta con título, descripción, icono, contenido y pie. |
| `Badge` | Etiqueta corta con texto y, si se quiere, icono. Tonos `neutral`, `info`, `success`, `warning` y `danger`; tamaños `sm` y `md`. |

No hay Toast, Alert, Banner, Modal ni ningún otro componente de aviso. Tampoco existe la carpeta `contracts/` en esta rama.

## Cuál usaría para avisar sin interrumpir

Ningún componente está hecho para eso. El que más se acerca es **`Badge`**, con `tone="info"` o `tone="warning"`, un icono y siempre texto. Es una etiqueta en línea: no tapa nada, no roba el foco y no exige respuesta.

Limitaciones:
- Sirve para un estado corto ("Receta caducada", "Nuevo"), no para un mensaje con explicación o con acción.
- No tiene `role="status"` ni `aria-live`. Un lector de pantalla no anunciaría un aviso que aparezca de pronto.

Alternativa débil: una `Card` con `Badge` y un `Button` `ghost` en el pie, para un aviso con texto y una acción. Pero una `Card` no es un aviso, no se anuncia a las tecnologías de apoyo y ocupa sitio en la página.

**Recomendación:** para un aviso con frase completa, que se anuncie y que se pueda cerrar (un Toast o un Alert), el DS no tiene pieza. No habría que copiar estilos de `Badge` ni de `Card` en una pantalla. Habría que proponer un componente nuevo, con su contrato, tokens, historia y accesibilidad, y que una persona lo apruebe.

Como son datos de salud, ese aviso nunca debería ir solo con color: llevaría texto e icono, como ya hace `Badge`.
