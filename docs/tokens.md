# Tokens → clases de Tailwind

> Archivo generado por `npm run tokens` a partir de tokens/tokens.json. No lo edites a mano.

Cada token semantic y component tiene una **clase de Tailwind** con su nombre. Se usan en los componentes en lugar de los valores de Tailwind (`bg-blue-700`, `p-4`, `rounded-lg`…).

- **Clase de Tailwind:** lo que se escribe en `className`. Los colores también funcionan con otras utilidades (`bg-`, `text-`, `border-`…) y los espaciados con cualquier utilidad de espacio (`p-`, `m-`, `gap-`…).
- **Variable CSS:** el valor real, definido en `src/styles/tokens.css`.
- **Los estilos de texto** (`typography.*`) se usan con una sola clase que aplica tamaño, interlineado y peso a la vez: `text-heading`.
- **Los primitivos no tienen clase:** solo los usan los semánticos (ADR-001).
- **Anillo de foco doble:** `focus-ring-button`, `focus-ring-input`, `focus-ring-textarea`, `focus-ring-switch`. Junta el color del foco, el anillo claro exterior y el grosor del componente (docs/accesibilidad.md, regla 2).

## Semánticos

Para pantallas y para definir los tokens de componente.

| Token | Apunta a | Clase de Tailwind | Variable CSS | Para qué sirve |
|---|---|---|---|---|
| `color.background.neutral` | `color.gray.50` | `bg-background-neutral` | `--semantic-color-background-neutral` | Fondo principal de la app y de las superficies. |
| `color.background.neutral.subtle` | `color.gray.100` | `bg-background-neutral-subtle` | `--semantic-color-background-neutral-subtle` | Fondo de zonas secundarias que se separan un poco del principal, como una barra lateral o una fila al pasar el ratón. |
| `color.background.neutral.strong` | `color.gray.200` | `bg-background-neutral-strong` | `--semantic-color-background-neutral-strong` | Fondo más marcado para separar bloques o elementos desactivados. |
| `color.background.neutral.inverted` | `color.gray.900` | `bg-background-neutral-inverted` | `--semantic-color-background-neutral-inverted` | Fondo oscuro, por ejemplo para un tooltip o un aviso flotante (toast). |
| `color.background.brand` | `color.brand.700` | `bg-background-brand` | `--semantic-color-background-brand` | Fondo de la acción principal, como el botón primary. Sobre él va el texto brand.inverted. |
| `color.background.brand.hover` | `color.brand.800` | `bg-background-brand-hover` | `--semantic-color-background-brand-hover` | Fondo de la acción principal al pasar el ratón. |
| `color.background.brand.subtle` | `color.brand.50` | `bg-background-brand-subtle` | `--semantic-color-background-brand-subtle` | Fondo suave de marca: hover del botón ghost y fondo de iconos destacados. |
| `color.background.danger` | `color.red.700` | `bg-background-danger` | `--semantic-color-background-danger` | Fondo de acciones de peligro o que borran, como el botón danger. Sobre él va el texto danger.inverted. |
| `color.background.danger.hover` | `color.red.800` | `bg-background-danger-hover` | `--semantic-color-background-danger-hover` | Fondo de acciones de peligro al pasar el ratón. |
| `color.background.danger.subtle` | `color.red.50` | `bg-background-danger-subtle` | `--semantic-color-background-danger-subtle` | Fondo suave de peligro, por ejemplo un badge o un aviso de error. |
| `color.background.success.subtle` | `color.green.50` | `bg-background-success-subtle` | `--semantic-color-background-success-subtle` | Fondo suave de éxito, por ejemplo un badge de "Tomada". |
| `color.background.warning.subtle` | `color.orange.50` | `bg-background-warning-subtle` | `--semantic-color-background-warning-subtle` | Fondo suave de aviso, por ejemplo un badge de "Pendiente". |
| `color.background.info.subtle` | `color.brand.50` | `bg-background-info-subtle` | `--semantic-color-background-info-subtle` | Fondo suave de información, por ejemplo un badge informativo. |
| `color.background.transparent` | `color.transparent` | `bg-background-transparent` | `--semantic-color-background-transparent` | Sin fondo: deja ver la superficie de debajo. Para acciones de poco peso, como el botón ghost. |
| `color.background.overlay` | `color.overlay` | `bg-background-overlay` | `--semantic-color-background-overlay` | Velo detrás de un diálogo: indica que el resto de la pantalla no se puede usar mientras está abierto. |
| `color.text.neutral` | `color.gray.900` | `text-text-neutral` | `--semantic-color-text-neutral` | Texto principal sobre fondos neutros. |
| `color.text.neutral.subtle` | `color.gray.600` | `text-text-neutral-subtle` | `--semantic-color-text-neutral-subtle` | Texto secundario: ayudas, descripciones y datos de menor importancia. |
| `color.text.brand` | `color.brand.800` | `text-text-brand` | `--semantic-color-text-brand` | Texto de marca sobre fondos neutros, como el botón ghost o un enlace. |
| `color.text.brand.inverted` | `color.gray.50` | `text-text-brand-inverted` | `--semantic-color-text-brand-inverted` | Texto sobre el fondo brand, por ejemplo en el botón primary. |
| `color.text.danger` | `color.red.700` | `text-text-danger` | `--semantic-color-text-danger` | Texto de error o peligro sobre fondos neutros, como el mensaje de error de un campo. |
| `color.text.danger.inverted` | `color.gray.50` | `text-text-danger-inverted` | `--semantic-color-text-danger-inverted` | Texto sobre el fondo danger, por ejemplo en el botón danger. |
| `color.text.success` | `color.green.800` | `text-text-success` | `--semantic-color-text-success` | Texto de éxito o confirmación, como "Medicación tomada". |
| `color.text.info` | `color.brand.800` | `text-text-info` | `--semantic-color-text-info` | Texto informativo sobre fondos neutros o sobre background.info.subtle. |
| `color.text.warning` | `color.orange.800` | `text-text-warning` | `--semantic-color-text-warning` | Texto de aviso sobre fondos neutros o sobre background.warning.subtle. |
| `color.icon.neutral` | `color.gray.900` | `text-icon-neutral` | `--semantic-color-icon-neutral` | Icono principal sobre fondos neutros. |
| `color.icon.neutral.subtle` | `color.gray.600` | `text-icon-neutral-subtle` | `--semantic-color-icon-neutral-subtle` | Icono secundario: ayudas, descripciones y datos de menor importancia. |
| `color.icon.brand` | `color.brand.700` | `text-icon-brand` | `--semantic-color-icon-brand` | Icono de marca sobre fondos neutros, como en el botón ghost. |
| `color.icon.brand.inverted` | `color.gray.50` | `text-icon-brand-inverted` | `--semantic-color-icon-brand-inverted` | Icono sobre el fondo brand, por ejemplo en el botón primary. |
| `color.icon.danger` | `color.red.700` | `text-icon-danger` | `--semantic-color-icon-danger` | Icono de error o peligro sobre fondos neutros, como el mensaje de error de un campo. |
| `color.icon.danger.inverted` | `color.gray.50` | `text-icon-danger-inverted` | `--semantic-color-icon-danger-inverted` | Icono sobre el fondo danger, por ejemplo en el botón danger. |
| `color.icon.success` | `color.green.700` | `text-icon-success` | `--semantic-color-icon-success` | Icono de éxito o confirmación, como "Medicación tomada". |
| `color.icon.info` | `color.brand.700` | `text-icon-info` | `--semantic-color-icon-info` | Icono informativo. |
| `color.icon.warning` | `color.orange.700` | `text-icon-warning` | `--semantic-color-icon-warning` | Icono de aviso. |
| `color.border.neutral` | `color.gray.300` | `border-border-neutral` | `--semantic-color-border-neutral` | Borde decorativo y separadores. No sirve para delimitar campos: no llega a 3:1 de contraste. |
| `color.border.neutral.strong` | `color.gray.500` | `border-border-neutral-strong` | `--semantic-color-border-neutral-strong` | Borde que delimita elementos con los que se interactúa, como un campo de texto (contraste de 3:1 o más). |
| `color.border.focus` | `color.brand.700` | `outline-border-focus` | `--semantic-color-border-focus` | Contorno de foco al navegar con el teclado. |
| `color.border.focus.inverted` | `color.gray.50` | `outline-border-focus-inverted` | `--semantic-color-border-focus-inverted` | Anillo exterior claro del foco. Rodea a color.border.focus para que el foco pase 3:1 sobre cualquier fondo, también oscuro o de color. |
| `color.border.danger` | `color.red.700` | `border-border-danger` | `--semantic-color-border-danger` | Borde de un campo con error. |
| `typography.display.font-size` | `font-size.5xl` | `text-display` | `--semantic-typography-display-font-size` | Tamaño del estilo display. |
| `typography.display.line-height` | `line-height.1200` | `text-display` | `--semantic-typography-display-line-height` | Interlineado del estilo display. |
| `typography.display.font-weight` | `font-weight.700` | `text-display` | `--semantic-typography-display-font-weight` | Peso del estilo display. |
| `typography.heading.font-size` | `font-size.3xl` | `text-heading` | `--semantic-typography-heading-font-size` | Tamaño del estilo heading. |
| `typography.heading.line-height` | `line-height.900` | `text-heading` | `--semantic-typography-heading-line-height` | Interlineado del estilo heading. |
| `typography.heading.font-weight` | `font-weight.600` | `text-heading` | `--semantic-typography-heading-font-weight` | Peso del estilo heading. |
| `typography.title.font-size` | `font-size.xl` | `text-title` | `--semantic-typography-title-font-size` | Tamaño del estilo title. |
| `typography.title.line-height` | `line-height.700` | `text-title` | `--semantic-typography-title-line-height` | Interlineado del estilo title. |
| `typography.title.font-weight` | `font-weight.600` | `text-title` | `--semantic-typography-title-font-weight` | Peso del estilo title. |
| `typography.body.font-size` | `font-size.base` | `text-body` | `--semantic-typography-body-font-size` | Tamaño del estilo body. |
| `typography.body.line-height` | `line-height.600` | `text-body` | `--semantic-typography-body-line-height` | Interlineado del estilo body. |
| `typography.body.font-weight` | `font-weight.400` | `text-body` | `--semantic-typography-body-font-weight` | Peso del estilo body. |
| `typography.label.font-size` | `font-size.sm` | `text-label` | `--semantic-typography-label-font-size` | Tamaño del estilo label. |
| `typography.label.line-height` | `line-height.500` | `text-label` | `--semantic-typography-label-line-height` | Interlineado del estilo label. |
| `typography.label.font-weight` | `font-weight.500` | `text-label` | `--semantic-typography-label-font-weight` | Peso del estilo label. |
| `typography.caption.font-size` | `font-size.xs` | `text-caption` | `--semantic-typography-caption-font-size` | Tamaño del estilo caption. |
| `typography.caption.line-height` | `line-height.400` | `text-caption` | `--semantic-typography-caption-line-height` | Interlineado del estilo caption. |
| `typography.caption.font-weight` | `font-weight.400` | `text-caption` | `--semantic-typography-caption-font-weight` | Peso del estilo caption. |
| `space.none` | `spacing.0` | `p-space-none` | `--semantic-space-none` | Sin espacio. |
| `space.2xs` | `spacing.050` | `p-space-2xs` | `--semantic-space-2xs` | Mínimo: separa piezas que van pegadas, como un icono de su texto en un badge. |
| `space.xs` | `spacing.100` | `p-space-xs` | `--semantic-space-xs` | Muy pequeño: dentro de componentes compactos. |
| `space.sm` | `spacing.200` | `p-space-sm` | `--semantic-space-sm` | Pequeño: entre un icono y su texto, o dentro de un botón. |
| `space.md` | `spacing.300` | `p-space-md` | `--semantic-space-md` | Medio: entre elementos relacionados. |
| `space.lg` | `spacing.400` | `p-space-lg` | `--semantic-space-lg` | Grande: relleno de tarjetas y separación entre bloques. |
| `space.xl` | `spacing.600` | `p-space-xl` | `--semantic-space-xl` | Muy grande: entre secciones de una pantalla. |
| `space.2xl` | `spacing.800` | `p-space-2xl` | `--semantic-space-2xl` | Separación amplia entre grupos. |
| `space.3xl` | `spacing.1200` | `p-space-3xl` | `--semantic-space-3xl` | Márgenes generosos de página. |
| `space.4xl` | `spacing.1600` | `p-space-4xl` | `--semantic-space-4xl` | El espacio más grande: cabeceras y portadas. |
| `radius.none` | `radius.0` | `rounded-radius-none` | `--semantic-radius-none` | Esquinas rectas. |
| `radius.sm` | `radius.100` | `rounded-radius-sm` | `--semantic-radius-sm` | Redondeo pequeño: badges y elementos pequeños. |
| `radius.md` | `radius.200` | `rounded-radius-md` | `--semantic-radius-md` | Redondeo medio: campos de texto. |
| `radius.lg` | `radius.300` | `rounded-radius-lg` | `--semantic-radius-lg` | Redondeo grande: tarjetas. |
| `radius.xl` | `radius.400` | `rounded-radius-xl` | `--semantic-radius-xl` | Redondeo muy grande: ventanas y paneles. |
| `radius.full` | `radius.full` | `rounded-radius-full` | `--semantic-radius-full` | Píldora o círculo: botones y avatares. |
| `border-width.default` | `border-width.1` | `border-width-default` · `outline-width-default` | `--semantic-border-width-default` | Borde normal de campos, tarjetas y separadores. |
| `border-width.strong` | `border-width.2` | `border-width-strong` · `outline-width-strong` | `--semantic-border-width-strong` | Borde destacado, por ejemplo de un elemento seleccionado. |
| `border-width.focus` | `border-width.2` | `border-width-focus` · `outline-width-focus` | `--semantic-border-width-focus` | Grosor del contorno de foco al navegar con el teclado. |
| `elevation.sm` |  | `shadow-elevation-sm` | `--semantic-elevation-sm` | Elevación baja: tarjetas y elementos apenas separados del fondo. |
| `elevation.md` |  | `shadow-elevation-md` | `--semantic-elevation-md` | Elevación media: menús desplegables y elementos que flotan sobre el contenido. |
| `elevation.lg` |  | `shadow-elevation-lg` | `--semantic-elevation-lg` | Elevación alta: ventanas modales y paneles. |
| `icon.size.sm` | `spacing.400` | `size-icon-size-sm` | `--semantic-icon-size-sm` | Icono pequeño, 16px: junto a texto pequeño, como un badge o un mensaje de error. |
| `icon.size.md` | `spacing.500` | `size-icon-size-md` | `--semantic-icon-size-md` | Icono normal, 20px: botones y campos. |
| `icon.size.lg` | `spacing.600` | `size-icon-size-lg` | `--semantic-icon-size-lg` | Icono grande, 24px: cabeceras de tarjeta y botones grandes. |
| `icon.stroke` | `stroke-width.2` | `stroke-icon-stroke` | `--semantic-icon-stroke` | Grosor del trazo de todos los iconos. |
| `width.narrow` | `container.md` | `w-width-narrow` | `--semantic-width-narrow` | Ancho de piezas estrechas que flotan sobre la pantalla, como un diálogo (448px). En pantallas pequeñas se ajusta al espacio disponible. |

## De componente

Solo para su componente.

| Token | Apunta a | Clase de Tailwind | Variable CSS | Para qué sirve |
|---|---|---|---|---|
| `button.background.brand` | `color.background.brand` | `bg-button-background-brand` | `--component-button-background-brand` | Fondo del botón primary. |
| `button.background.brand.hover` | `color.background.brand.hover` | `bg-button-background-brand-hover` | `--component-button-background-brand-hover` | Fondo del botón primary al pasar el ratón. |
| `button.background.brand.subtle.hover` | `color.background.brand.subtle` | `bg-button-background-brand-subtle-hover` | `--component-button-background-brand-subtle-hover` | Fondo del botón ghost al pasar el ratón (en reposo es transparente). |
| `button.background.neutral` | `color.background.neutral` | `bg-button-background-neutral` | `--component-button-background-neutral` | Fondo del botón secondary. |
| `button.background.neutral.hover` | `color.background.neutral.subtle` | `bg-button-background-neutral-hover` | `--component-button-background-neutral-hover` | Fondo del botón secondary al pasar el ratón. |
| `button.background.danger` | `color.background.danger` | `bg-button-background-danger` | `--component-button-background-danger` | Fondo del botón danger. |
| `button.background.danger.hover` | `color.background.danger.hover` | `bg-button-background-danger-hover` | `--component-button-background-danger-hover` | Fondo del botón danger al pasar el ratón. |
| `button.background.disabled` | `color.background.neutral.strong` | `bg-button-background-disabled` | `--component-button-background-disabled` | Fondo de cualquier botón desactivado. |
| `button.background.transparent` | `color.background.transparent` | `bg-button-background-transparent` | `--component-button-background-transparent` | Fondo del botón ghost en reposo. |
| `button.text.brand` | `color.text.brand` | `text-button-text-brand` | `--component-button-text-brand` | Texto del botón ghost. |
| `button.text.brand.inverted` | `color.text.brand.inverted` | `text-button-text-brand-inverted` | `--component-button-text-brand-inverted` | Texto del botón primary. |
| `button.text.neutral` | `color.text.neutral` | `text-button-text-neutral` | `--component-button-text-neutral` | Texto del botón secondary. |
| `button.text.danger.inverted` | `color.text.danger.inverted` | `text-button-text-danger-inverted` | `--component-button-text-danger-inverted` | Texto del botón danger. |
| `button.text.disabled` | `color.text.neutral.subtle` | `text-button-text-disabled` | `--component-button-text-disabled` | Texto de cualquier botón desactivado. |
| `button.icon.brand` | `color.icon.brand` | `text-button-icon-brand` | `--component-button-icon-brand` | Icono del botón ghost. |
| `button.icon.brand.inverted` | `color.icon.brand.inverted` | `text-button-icon-brand-inverted` | `--component-button-icon-brand-inverted` | Icono del botón primary. |
| `button.icon.neutral` | `color.icon.neutral` | `text-button-icon-neutral` | `--component-button-icon-neutral` | Icono del botón secondary. |
| `button.icon.danger.inverted` | `color.icon.danger.inverted` | `text-button-icon-danger-inverted` | `--component-button-icon-danger-inverted` | Icono del botón danger. |
| `button.icon.disabled` | `color.icon.neutral.subtle` | `text-button-icon-disabled` | `--component-button-icon-disabled` | Icono de cualquier botón desactivado. |
| `button.border.neutral` | `color.border.neutral` | `border-button-border-neutral` | `--component-button-border-neutral` | Borde del botón secondary. |
| `button.border.focus` | `color.border.focus` | `outline-button-border-focus` | `--component-button-border-focus` | Contorno del botón al recibir el foco del teclado. |
| `button.border.focus.inverted` | `color.border.focus.inverted` | `outline-button-border-focus-inverted` | `--component-button-border-focus-inverted` | Anillo exterior claro del foco del botón. |
| `button.border-width` | `border-width.default` | `border-width-button-border-width` · `outline-width-button-border-width` | `--component-button-border-width` | Grosor del borde del botón secondary. |
| `button.border-width.focus` | `border-width.focus` | `border-width-button-border-width-focus` · `outline-width-button-border-width-focus` | `--component-button-border-width-focus` | Grosor del contorno de foco del botón. |
| `button.radius` | `radius.full` | `rounded-button-radius` | `--component-button-radius` | Esquinas del botón: forma de píldora. |
| `button.padding-x.sm` | `space.md` | `px-button-padding-x-sm` | `--component-button-padding-x-sm` | Relleno horizontal del botón pequeño (sm). |
| `button.padding-x.md` | `space.lg` | `px-button-padding-x-md` | `--component-button-padding-x-md` | Relleno horizontal del botón mediano (md). |
| `button.padding-x.lg` | `space.xl` | `px-button-padding-x-lg` | `--component-button-padding-x-lg` | Relleno horizontal del botón grande (lg). |
| `button.gap.sm` | `space.xs` | `gap-button-gap-sm` | `--component-button-gap-sm` | Separación entre icono y texto en el botón pequeño. |
| `button.gap.md` | `space.sm` | `gap-button-gap-md` | `--component-button-gap-md` | Separación entre icono y texto en los botones mediano y grande. |
| `button.font-size.sm` | `typography.label.font-size` | `text-button-font-size-sm` | `--component-button-font-size-sm` | Tamaño de texto del botón pequeño. |
| `button.font-size.md` | `typography.body.font-size` | `text-button-font-size-md` | `--component-button-font-size-md` | Tamaño de texto del botón mediano. |
| `button.font-size.lg` | `typography.title.font-size` | `text-button-font-size-lg` | `--component-button-font-size-lg` | Tamaño de texto del botón grande. |
| `button.line-height.sm` | `typography.label.line-height` | `leading-button-line-height-sm` | `--component-button-line-height-sm` | Interlineado del botón pequeño. |
| `button.line-height.md` | `typography.body.line-height` | `leading-button-line-height-md` | `--component-button-line-height-md` | Interlineado del botón mediano. |
| `button.line-height.lg` | `typography.title.line-height` | `leading-button-line-height-lg` | `--component-button-line-height-lg` | Interlineado del botón grande. |
| `button.font-weight` | `typography.label.font-weight` | `font-button-font-weight` | `--component-button-font-weight` | Peso del texto de todos los botones. |
| `button.padding-y.sm` | `space.xs` | `py-button-padding-y-sm` | `--component-button-padding-y-sm` | Relleno vertical del botón pequeño. Con su interlineado, da una altura de 28px. |
| `button.padding-y.md` | `space.sm` | `py-button-padding-y-md` | `--component-button-padding-y-md` | Relleno vertical del botón mediano. Con su interlineado, da una altura de 40px. |
| `button.padding-y.lg` | `space.md` | `py-button-padding-y-lg` | `--component-button-padding-y-lg` | Relleno vertical del botón grande. Con su interlineado, da una altura de 52px. |
| `button.focus-offset` | `space.2xs` | `outline-offset-button-focus-offset` | `--component-button-focus-offset` | Separación entre el botón y su contorno de foco. |
| `button.icon-size.sm` | `icon.size.sm` | `size-button-icon-size-sm` | `--component-button-icon-size-sm` | Icono del botón sm. |
| `button.icon-size.md` | `icon.size.md` | `size-button-icon-size-md` | `--component-button-icon-size-md` | Icono del botón md. |
| `button.icon-size.lg` | `icon.size.lg` | `size-button-icon-size-lg` | `--component-button-icon-size-lg` | Icono del botón lg. |
| `button.icon-stroke` | `icon.stroke` | `stroke-button-icon-stroke` | `--component-button-icon-stroke` | Grosor del trazo del icono del botón. |
| `input.background` | `color.background.neutral` | `bg-input-background` | `--component-input-background` | Fondo del campo. |
| `input.background.disabled` | `color.background.neutral.subtle` | `bg-input-background-disabled` | `--component-input-background-disabled` | Fondo del campo desactivado. |
| `input.background.transparent` | `color.background.transparent` | `bg-input-background-transparent` | `--component-input-background-transparent` | Fondo del texto dentro de la caja: transparente, para que se vea el fondo de la caja. |
| `input.text` | `color.text.neutral` | `text-input-text` | `--component-input-text` | Texto que escribe la persona. |
| `input.text.placeholder` | `color.text.neutral.subtle` | `text-input-text-placeholder` | `--component-input-text-placeholder` | Texto de ejemplo dentro del campo vacío. |
| `input.text.disabled` | `color.text.neutral.subtle` | `text-input-text-disabled` | `--component-input-text-disabled` | Texto del campo desactivado. |
| `input.label.text` | `color.text.neutral` | `text-input-label-text` | `--component-input-label-text` | Texto de la etiqueta encima del campo. |
| `input.label.required` | `color.text.danger` | `text-input-label-required` | `--component-input-label-required` | Asterisco de campo obligatorio. |
| `input.label.font-size` | `typography.label.font-size` | `text-input-label-font-size` | `--component-input-label-font-size` | Tamaño de la etiqueta. |
| `input.label.font-weight` | `typography.label.font-weight` | `font-input-label-font-weight` | `--component-input-label-font-weight` | Peso de la etiqueta. |
| `input.hint.text` | `color.text.neutral.subtle` | `text-input-hint-text` | `--component-input-hint-text` | Texto de ayuda debajo del campo. |
| `input.hint.font-size` | `typography.label.font-size` | `text-input-hint-font-size` | `--component-input-hint-font-size` | Tamaño de la ayuda y del mensaje de error. |
| `input.error.text` | `color.text.danger` | `text-input-error-text` | `--component-input-error-text` | Mensaje de error debajo del campo. |
| `input.error.icon` | `color.icon.danger` | `text-input-error-icon` | `--component-input-error-icon` | Icono del mensaje de error. |
| `input.error.icon-size` | `icon.size.sm` | `size-input-error-icon-size` | `--component-input-error-icon-size` | Icono del mensaje de error. |
| `input.icon` | `color.icon.neutral.subtle` | `text-input-icon` | `--component-input-icon` | Icono dentro del campo, por ejemplo una lupa. |
| `input.border` | `color.border.neutral.strong` | `border-input-border` | `--component-input-border` | Borde del campo en reposo. |
| `input.border.danger` | `color.border.danger` | `border-input-border-danger` | `--component-input-border-danger` | Borde del campo con error. |
| `input.border.focus` | `color.border.focus` | `outline-input-border-focus` | `--component-input-border-focus` | Contorno del campo al recibir el foco del teclado. |
| `input.border.focus.inverted` | `color.border.focus.inverted` | `outline-input-border-focus-inverted` | `--component-input-border-focus-inverted` | Anillo exterior claro del foco del campo. |
| `input.border-width` | `border-width.default` | `border-width-input-border-width` · `outline-width-input-border-width` | `--component-input-border-width` | Grosor del borde del campo. |
| `input.border-width.focus` | `border-width.focus` | `border-width-input-border-width-focus` · `outline-width-input-border-width-focus` | `--component-input-border-width-focus` | Grosor del contorno de foco del campo. |
| `input.radius` | `radius.md` | `rounded-input-radius` | `--component-input-radius` | Esquinas del campo. |
| `input.padding-x` | `space.md` | `px-input-padding-x` | `--component-input-padding-x` | Relleno horizontal dentro del campo. |
| `input.gap` | `space.xs` | `gap-input-gap` | `--component-input-gap` | Separación entre etiqueta, campo y textos de ayuda o error. |
| `input.font-size` | `typography.body.font-size` | `text-input-font-size` | `--component-input-font-size` | Tamaño del texto que se escribe. |
| `input.line-height` | `typography.body.line-height` | `leading-input-line-height` | `--component-input-line-height` | Interlineado del texto que se escribe. |
| `input.padding-y` | `space.sm` | `py-input-padding-y` | `--component-input-padding-y` | Relleno vertical dentro del campo. Con el interlineado y el borde, da una altura de 42px. |
| `input.icon-gap` | `space.sm` | `gap-input-icon-gap` | `--component-input-icon-gap` | Separación entre el icono del campo y el texto. |
| `input.focus-offset` | `space.2xs` | `outline-offset-input-focus-offset` | `--component-input-focus-offset` | Separación entre la caja del campo y su anillo de foco. Igual que en el botón, para que todos los componentes tengan el mismo anillo. |
| `input.icon-size` | `icon.size.md` | `size-input-icon-size` | `--component-input-icon-size` | Icono dentro del campo. |
| `input.icon-stroke` | `icon.stroke` | `stroke-input-icon-stroke` | `--component-input-icon-stroke` | Grosor del trazo de los iconos del campo. |
| `card.background` | `color.background.neutral` | `bg-card-background` | `--component-card-background` | Fondo de la tarjeta. |
| `card.border` | `color.border.neutral` | `border-card-border` | `--component-card-border` | Borde de la tarjeta y línea que separa el pie. |
| `card.border-width` | `border-width.default` | `border-width-card-border-width` · `outline-width-card-border-width` | `--component-card-border-width` | Grosor del borde de la tarjeta. |
| `card.radius` | `radius.lg` | `rounded-card-radius` | `--component-card-radius` | Esquinas de la tarjeta. |
| `card.padding` | `space.lg` | `p-card-padding` | `--component-card-padding` | Relleno interior de la tarjeta. |
| `card.gap` | `space.lg` | `gap-card-gap` | `--component-card-gap` | Separación entre cabecera, contenido y pie. |
| `card.header.gap` | `space.md` | `gap-card-header-gap` | `--component-card-header-gap` | Separación entre el icono y el título. |
| `card.header.text-gap` | `space.2xs` | `gap-card-header-text-gap` | `--component-card-header-text-gap` | Separación entre el título y la descripción. |
| `card.elevation` | `elevation.sm` | `shadow-card-elevation` | `--component-card-elevation` | Sombra de la tarjeta. |
| `card.title.text` | `color.text.neutral` | `text-card-title-text` | `--component-card-title-text` | Color del título. |
| `card.title.font-size` | `typography.title.font-size` | `text-card-title-font-size` | `--component-card-title-font-size` | Tamaño del título. |
| `card.title.line-height` | `typography.title.line-height` | `leading-card-title-line-height` | `--component-card-title-line-height` | Interlineado del título. |
| `card.title.font-weight` | `typography.title.font-weight` | `font-card-title-font-weight` | `--component-card-title-font-weight` | Peso del título. |
| `card.description.text` | `color.text.neutral.subtle` | `text-card-description-text` | `--component-card-description-text` | Color del texto bajo el título. |
| `card.description.font-size` | `typography.label.font-size` | `text-card-description-font-size` | `--component-card-description-font-size` | Tamaño del texto bajo el título. |
| `card.body.text` | `color.text.neutral` | `text-card-body-text` | `--component-card-body-text` | Color del contenido principal. |
| `card.body.font-size` | `typography.body.font-size` | `text-card-body-font-size` | `--component-card-body-font-size` | Tamaño del contenido principal. |
| `card.icon` | `color.icon.brand` | `text-card-icon` | `--component-card-icon` | Icono de la cabecera. |
| `card.icon.background` | `color.background.brand.subtle` | `bg-card-icon-background` | `--component-card-icon-background` | Fondo del cuadrado que rodea el icono. |
| `card.icon.radius` | `radius.md` | `rounded-card-icon-radius` | `--component-card-icon-radius` | Esquinas del cuadrado del icono. |
| `card.icon.padding` | `space.sm` | `p-card-icon-padding` | `--component-card-icon-padding` | Relleno alrededor del icono de la cabecera. Con el icono de 24px, forma un cuadrado de 40px. |
| `card.footer.gap` | `space.sm` | `gap-card-footer-gap` | `--component-card-footer-gap` | Separación entre los botones del pie. |
| `card.footer.padding-top` | `space.lg` | `pt-card-footer-padding-top` | `--component-card-footer-padding-top` | Espacio entre la línea del pie y su contenido. |
| `card.icon-size` | `icon.size.lg` | `size-card-icon-size` | `--component-card-icon-size` | Icono de la cabecera. |
| `card.icon-stroke` | `icon.stroke` | `stroke-card-icon-stroke` | `--component-card-icon-stroke` | Grosor del trazo del icono de la cabecera. |
| `badge.background.neutral` | `color.background.neutral.subtle` | `bg-badge-background-neutral` | `--component-badge-background-neutral` | Fondo del badge con variant neutral (sin significado). |
| `badge.background.info` | `color.background.info.subtle` | `bg-badge-background-info` | `--component-badge-background-info` | Fondo del badge con variant info (información). |
| `badge.background.success` | `color.background.success.subtle` | `bg-badge-background-success` | `--component-badge-background-success` | Fondo del badge con variant success (éxito). |
| `badge.background.warning` | `color.background.warning.subtle` | `bg-badge-background-warning` | `--component-badge-background-warning` | Fondo del badge con variant warning (aviso). |
| `badge.background.danger` | `color.background.danger.subtle` | `bg-badge-background-danger` | `--component-badge-background-danger` | Fondo del badge con variant danger (peligro). |
| `badge.text.neutral` | `color.text.neutral` | `text-badge-text-neutral` | `--component-badge-text-neutral` | Texto del badge con variant neutral (sin significado). |
| `badge.text.info` | `color.text.info` | `text-badge-text-info` | `--component-badge-text-info` | Texto del badge con variant info (información). |
| `badge.text.success` | `color.text.success` | `text-badge-text-success` | `--component-badge-text-success` | Texto del badge con variant success (éxito). |
| `badge.text.warning` | `color.text.warning` | `text-badge-text-warning` | `--component-badge-text-warning` | Texto del badge con variant warning (aviso). |
| `badge.text.danger` | `color.text.danger` | `text-badge-text-danger` | `--component-badge-text-danger` | Texto del badge con variant danger (peligro). |
| `badge.icon.neutral` | `color.icon.neutral` | `text-badge-icon-neutral` | `--component-badge-icon-neutral` | Icono del badge con variant neutral (sin significado). |
| `badge.icon.info` | `color.icon.info` | `text-badge-icon-info` | `--component-badge-icon-info` | Icono del badge con variant info (información). |
| `badge.icon.success` | `color.icon.success` | `text-badge-icon-success` | `--component-badge-icon-success` | Icono del badge con variant success (éxito). |
| `badge.icon.warning` | `color.icon.warning` | `text-badge-icon-warning` | `--component-badge-icon-warning` | Icono del badge con variant warning (aviso). |
| `badge.icon.danger` | `color.icon.danger` | `text-badge-icon-danger` | `--component-badge-icon-danger` | Icono del badge con variant danger (peligro). |
| `badge.border` | `color.border.neutral` | `border-badge-border` | `--component-badge-border` | Borde fino del badge, igual en todos los tonos. |
| `badge.border-width` | `border-width.default` | `border-width-badge-border-width` · `outline-width-badge-border-width` | `--component-badge-border-width` | Grosor del borde del badge. |
| `badge.radius` | `radius.sm` | `rounded-badge-radius` | `--component-badge-radius` | Esquinas del badge: ligeramente redondeadas. |
| `badge.padding-x.sm` | `space.sm` | `px-badge-padding-x-sm` | `--component-badge-padding-x-sm` | Relleno horizontal del badge pequeño. |
| `badge.padding-x.md` | `space.md` | `px-badge-padding-x-md` | `--component-badge-padding-x-md` | Relleno horizontal del badge mediano. |
| `badge.padding-y.sm` | `space.2xs` | `py-badge-padding-y-sm` | `--component-badge-padding-y-sm` | Relleno vertical del badge pequeño. |
| `badge.padding-y.md` | `space.xs` | `py-badge-padding-y-md` | `--component-badge-padding-y-md` | Relleno vertical del badge mediano. |
| `badge.gap` | `space.xs` | `gap-badge-gap` | `--component-badge-gap` | Separación entre el icono y el texto. |
| `badge.font-size.sm` | `typography.caption.font-size` | `text-badge-font-size-sm` | `--component-badge-font-size-sm` | Tamaño de texto del badge pequeño. |
| `badge.font-size.md` | `typography.label.font-size` | `text-badge-font-size-md` | `--component-badge-font-size-md` | Tamaño de texto del badge mediano. |
| `badge.font-weight` | `typography.label.font-weight` | `font-badge-font-weight` | `--component-badge-font-weight` | Peso del texto del badge. |
| `badge.icon-size` | `icon.size.sm` | `size-badge-icon-size` | `--component-badge-icon-size` | Icono del badge, en los dos tamaños. |
| `badge.icon-stroke` | `icon.stroke` | `stroke-badge-icon-stroke` | `--component-badge-icon-stroke` | Grosor del trazo del icono del badge. |
| `textarea.background` | `color.background.neutral` | `bg-textarea-background` | `--component-textarea-background` | Fondo del campo. |
| `textarea.background.disabled` | `color.background.neutral.subtle` | `bg-textarea-background-disabled` | `--component-textarea-background-disabled` | Fondo del campo desactivado. |
| `textarea.text` | `color.text.neutral` | `text-textarea-text` | `--component-textarea-text` | Texto que escribe la persona. |
| `textarea.text.placeholder` | `color.text.neutral.subtle` | `text-textarea-text-placeholder` | `--component-textarea-text-placeholder` | Texto de ejemplo dentro del campo vacío. |
| `textarea.text.disabled` | `color.text.neutral.subtle` | `text-textarea-text-disabled` | `--component-textarea-text-disabled` | Texto del campo desactivado. |
| `textarea.label.text` | `color.text.neutral` | `text-textarea-label-text` | `--component-textarea-label-text` | Texto de la etiqueta encima del campo. |
| `textarea.label.required` | `color.text.danger` | `text-textarea-label-required` | `--component-textarea-label-required` | Asterisco de campo obligatorio. |
| `textarea.label.font-size` | `typography.label.font-size` | `text-textarea-label-font-size` | `--component-textarea-label-font-size` | Tamaño de la etiqueta. |
| `textarea.label.font-weight` | `typography.label.font-weight` | `font-textarea-label-font-weight` | `--component-textarea-label-font-weight` | Peso de la etiqueta. |
| `textarea.hint.text` | `color.text.neutral.subtle` | `text-textarea-hint-text` | `--component-textarea-hint-text` | Texto de ayuda debajo del campo. |
| `textarea.hint.font-size` | `typography.label.font-size` | `text-textarea-hint-font-size` | `--component-textarea-hint-font-size` | Tamaño de la ayuda y del mensaje de error. |
| `textarea.error.text` | `color.text.danger` | `text-textarea-error-text` | `--component-textarea-error-text` | Mensaje de error debajo del campo. |
| `textarea.error.icon` | `color.icon.danger` | `text-textarea-error-icon` | `--component-textarea-error-icon` | Icono del mensaje de error. |
| `textarea.error.icon-size` | `icon.size.sm` | `size-textarea-error-icon-size` | `--component-textarea-error-icon-size` | Icono del mensaje de error. |
| `textarea.icon-stroke` | `icon.stroke` | `stroke-textarea-icon-stroke` | `--component-textarea-icon-stroke` | Grosor del trazo del icono del mensaje de error. |
| `textarea.border` | `color.border.neutral.strong` | `border-textarea-border` | `--component-textarea-border` | Borde del campo en reposo. |
| `textarea.border.danger` | `color.border.danger` | `border-textarea-border-danger` | `--component-textarea-border-danger` | Borde del campo con error. |
| `textarea.border.focus` | `color.border.focus` | `outline-textarea-border-focus` | `--component-textarea-border-focus` | Contorno del campo al recibir el foco del teclado. |
| `textarea.border.focus.inverted` | `color.border.focus.inverted` | `outline-textarea-border-focus-inverted` | `--component-textarea-border-focus-inverted` | Anillo exterior claro del foco del campo. |
| `textarea.border-width` | `border-width.default` | `border-width-textarea-border-width` · `outline-width-textarea-border-width` | `--component-textarea-border-width` | Grosor del borde del campo. |
| `textarea.border-width.focus` | `border-width.focus` | `border-width-textarea-border-width-focus` · `outline-width-textarea-border-width-focus` | `--component-textarea-border-width-focus` | Grosor del contorno de foco del campo. |
| `textarea.radius` | `radius.md` | `rounded-textarea-radius` | `--component-textarea-radius` | Esquinas del campo. |
| `textarea.padding-x` | `space.md` | `px-textarea-padding-x` | `--component-textarea-padding-x` | Relleno horizontal dentro del campo. |
| `textarea.padding-y` | `space.sm` | `py-textarea-padding-y` | `--component-textarea-padding-y` | Relleno vertical dentro del campo. |
| `textarea.gap` | `space.xs` | `gap-textarea-gap` | `--component-textarea-gap` | Separación entre etiqueta, campo y textos de ayuda o error. |
| `textarea.font-size` | `typography.body.font-size` | `text-textarea-font-size` | `--component-textarea-font-size` | Tamaño del texto que se escribe. |
| `textarea.line-height` | `typography.body.line-height` | `leading-textarea-line-height` | `--component-textarea-line-height` | Interlineado del texto que se escribe. |
| `textarea.focus-offset` | `space.2xs` | `outline-offset-textarea-focus-offset` | `--component-textarea-focus-offset` | Separación clara entre el campo y su anillo de foco. |
| `dialog.background` | `color.background.neutral` | `bg-dialog-background` | `--component-dialog-background` | Fondo del diálogo. |
| `dialog.background.overlay` | `color.background.overlay` | `bg-dialog-background-overlay` | `--component-dialog-background-overlay` | Velo que oscurece la pantalla detrás del diálogo. |
| `dialog.title.text` | `color.text.neutral` | `text-dialog-title-text` | `--component-dialog-title-text` | Texto del título. |
| `dialog.title.font-size` | `typography.title.font-size` | `text-dialog-title-font-size` | `--component-dialog-title-font-size` | Tamaño del título. |
| `dialog.title.line-height` | `typography.title.line-height` | `leading-dialog-title-line-height` | `--component-dialog-title-line-height` | Interlineado del título. |
| `dialog.title.font-weight` | `typography.title.font-weight` | `font-dialog-title-font-weight` | `--component-dialog-title-font-weight` | Peso del título. |
| `dialog.description.text` | `color.text.neutral.subtle` | `text-dialog-description-text` | `--component-dialog-description-text` | Texto de la descripción bajo el título. |
| `dialog.description.font-size` | `typography.body.font-size` | `text-dialog-description-font-size` | `--component-dialog-description-font-size` | Tamaño de la descripción. |
| `dialog.body.text` | `color.text.neutral` | `text-dialog-body-text` | `--component-dialog-body-text` | Texto del contenido. |
| `dialog.body.font-size` | `typography.body.font-size` | `text-dialog-body-font-size` | `--component-dialog-body-font-size` | Tamaño del texto del contenido. |
| `dialog.radius` | `radius.lg` | `rounded-dialog-radius` | `--component-dialog-radius` | Esquinas del diálogo. |
| `dialog.padding` | `space.xl` | `p-dialog-padding` | `--component-dialog-padding` | Relleno interior del diálogo. |
| `dialog.gap` | `space.lg` | `gap-dialog-gap` | `--component-dialog-gap` | Separación entre cabecera, contenido y pie. |
| `dialog.header.gap` | `space.md` | `gap-dialog-header-gap` | `--component-dialog-header-gap` | Separación entre el título y el botón de cerrar. |
| `dialog.header.text-gap` | `space.xs` | `gap-dialog-header-text-gap` | `--component-dialog-header-text-gap` | Separación entre el título y la descripción. |
| `dialog.footer.gap` | `space.sm` | `gap-dialog-footer-gap` | `--component-dialog-footer-gap` | Separación entre los botones del pie. |
| `dialog.width` | `width.narrow` | `w-dialog-width` | `--component-dialog-width` | Ancho del diálogo. En pantallas pequeñas se ajusta al espacio disponible. |
| `dialog.elevation` | `elevation.lg` | `shadow-dialog-elevation` | `--component-dialog-elevation` | Sombra que separa el diálogo del velo. |
| `toast.background.neutral` | `color.background.neutral` | `bg-toast-background-neutral` | `--component-toast-background-neutral` | Fondo del aviso con variant neutral (sin significado). |
| `toast.background.info` | `color.background.info.subtle` | `bg-toast-background-info` | `--component-toast-background-info` | Fondo del aviso con variant info (información). |
| `toast.background.success` | `color.background.success.subtle` | `bg-toast-background-success` | `--component-toast-background-success` | Fondo del aviso con variant success (éxito). |
| `toast.background.warning` | `color.background.warning.subtle` | `bg-toast-background-warning` | `--component-toast-background-warning` | Fondo del aviso con variant warning (aviso). |
| `toast.background.danger` | `color.background.danger.subtle` | `bg-toast-background-danger` | `--component-toast-background-danger` | Fondo del aviso con variant danger (peligro). |
| `toast.icon.neutral` | `color.icon.neutral` | `text-toast-icon-neutral` | `--component-toast-icon-neutral` | Icono del aviso con variant neutral (sin significado). |
| `toast.icon.info` | `color.icon.info` | `text-toast-icon-info` | `--component-toast-icon-info` | Icono del aviso con variant info (información). |
| `toast.icon.success` | `color.icon.success` | `text-toast-icon-success` | `--component-toast-icon-success` | Icono del aviso con variant success (éxito). |
| `toast.icon.warning` | `color.icon.warning` | `text-toast-icon-warning` | `--component-toast-icon-warning` | Icono del aviso con variant warning (aviso). |
| `toast.icon.danger` | `color.icon.danger` | `text-toast-icon-danger` | `--component-toast-icon-danger` | Icono del aviso con variant danger (peligro). |
| `toast.text` | `color.text.neutral` | `text-toast-text` | `--component-toast-text` | Texto del aviso, igual en todas las variantes: el significado lo dan el icono y el texto. |
| `toast.border` | `color.border.neutral` | `border-toast-border` | `--component-toast-border` | Borde del aviso. |
| `toast.border-width` | `border-width.default` | `border-width-toast-border-width` · `outline-width-toast-border-width` | `--component-toast-border-width` | Grosor del borde del aviso. |
| `toast.radius` | `radius.md` | `rounded-toast-radius` | `--component-toast-radius` | Esquinas del aviso. |
| `toast.padding` | `space.md` | `p-toast-padding` | `--component-toast-padding` | Relleno interior del aviso. |
| `toast.gap` | `space.sm` | `gap-toast-gap` | `--component-toast-gap` | Separación entre el icono, el texto y el botón de cerrar. |
| `toast.text-gap` | `space.2xs` | `gap-toast-text-gap` | `--component-toast-text-gap` | Separación entre el título y el mensaje. |
| `toast.font-size` | `typography.label.font-size` | `text-toast-font-size` | `--component-toast-font-size` | Tamaño del texto del aviso. |
| `toast.line-height` | `typography.label.line-height` | `leading-toast-line-height` | `--component-toast-line-height` | Interlineado del texto del aviso. |
| `toast.title.font-weight` | `typography.title.font-weight` | `font-toast-title-font-weight` | `--component-toast-title-font-weight` | Peso del título del aviso. |
| `toast.icon-size` | `icon.size.md` | `size-toast-icon-size` | `--component-toast-icon-size` | Icono del aviso. |
| `toast.icon-stroke` | `icon.stroke` | `stroke-toast-icon-stroke` | `--component-toast-icon-stroke` | Grosor del trazo del icono del aviso. |
| `toast.elevation` | `elevation.md` | `shadow-toast-elevation` | `--component-toast-elevation` | Sombra que separa el aviso del contenido de debajo. |
| `switch.track.background` | `color.background.neutral.strong` | `bg-switch-track-background` | `--component-switch-track-background` | Fondo del carril del interruptor desactivado. |
| `switch.track.background.checked` | `color.background.brand` | `bg-switch-track-background-checked` | `--component-switch-track-background-checked` | Fondo del carril activado. |
| `switch.track.background.checked.hover` | `color.background.brand.hover` | `bg-switch-track-background-checked-hover` | `--component-switch-track-background-checked-hover` | Fondo del carril activado al pasar el ratón. |
| `switch.track.background.disabled` | `color.background.neutral.subtle` | `bg-switch-track-background-disabled` | `--component-switch-track-background-disabled` | Fondo del carril con disabled. |
| `switch.track.border` | `color.border.neutral.strong` | `border-switch-track-border` | `--component-switch-track-border` | Borde del carril desactivado: lo separa del fondo (3:1). |
| `switch.track.border.checked` | `color.background.transparent` | `border-switch-track-border-checked` | `--component-switch-track-border-checked` | El carril activado no necesita borde: su fondo ya contrasta. |
| `switch.track.border.disabled` | `color.border.neutral` | `border-switch-track-border-disabled` | `--component-switch-track-border-disabled` | Borde del carril con disabled. |
| `switch.track.border-width` | `border-width.strong` | `border-width-switch-track-border-width` · `outline-width-switch-track-border-width` | `--component-switch-track-border-width` | Grosor del borde del carril. |
| `switch.track.width` | `space.3xl` | `w-switch-track-width` | `--component-switch-track-width` | Ancho del carril. |
| `switch.track.height` | `space.xl` | `p-switch-track-height` | `--component-switch-track-height` | Alto del carril. |
| `switch.thumb.background` | `color.icon.neutral.subtle` | `bg-switch-thumb-background` | `--component-switch-thumb-background` | Bolita con el interruptor desactivado. |
| `switch.thumb.background.hover` | `color.icon.neutral` | `bg-switch-thumb-background-hover` | `--component-switch-thumb-background-hover` | Bolita desactivada al pasar el ratón. |
| `switch.thumb.background.checked` | `color.background.neutral` | `bg-switch-thumb-background-checked` | `--component-switch-thumb-background-checked` | Bolita con el interruptor activado, sobre el fondo de marca. |
| `switch.thumb.background.disabled` | `color.icon.neutral.subtle` | `bg-switch-thumb-background-disabled` | `--component-switch-thumb-background-disabled` | Bolita con disabled, activada o no. |
| `switch.thumb.size` | `space.lg` | `p-switch-thumb-size` | `--component-switch-thumb-size` | Diámetro de la bolita. |
| `switch.thumb.offset` | `space.2xs` | `p-switch-thumb-offset` | `--component-switch-thumb-offset` | Separación entre la bolita y el borde del carril. |
| `switch.thumb.travel` | `space.xl` | `p-switch-thumb-travel` | `--component-switch-thumb-travel` | Cuánto se desplaza la bolita al activarse. |
| `switch.label.text` | `color.text.neutral` | `text-switch-label-text` | `--component-switch-label-text` | Texto de la etiqueta. |
| `switch.label.text.disabled` | `color.text.neutral.subtle` | `text-switch-label-text-disabled` | `--component-switch-label-text-disabled` | Texto de la etiqueta con disabled. |
| `switch.label.font-size` | `typography.body.font-size` | `text-switch-label-font-size` | `--component-switch-label-font-size` | Tamaño del texto. |
| `switch.label.line-height` | `typography.body.line-height` | `leading-switch-label-line-height` | `--component-switch-label-line-height` | Interlineado del texto: la altura de la fila sale de aquí, no es fija. |
| `switch.border.focus` | `color.border.focus` | `outline-switch-border-focus` | `--component-switch-border-focus` | Anillo de color del foco del interruptor. |
| `switch.border.focus.inverted` | `color.border.focus.inverted` | `outline-switch-border-focus-inverted` | `--component-switch-border-focus-inverted` | Anillo claro exterior del foco. |
| `switch.border-width.focus` | `border-width.focus` | `border-width-switch-border-width-focus` · `outline-width-switch-border-width-focus` | `--component-switch-border-width-focus` | Grosor del anillo de foco. |
| `switch.focus-offset` | `space.2xs` | `outline-offset-switch-focus-offset` | `--component-switch-focus-offset` | Separación entre el carril y su anillo de foco. Igual que en el resto de componentes. |
| `switch.radius` | `radius.full` | `rounded-switch-radius` | `--component-switch-radius` | Carril y bolita completamente redondos. |
| `switch.gap` | `space.sm` | `gap-switch-gap` | `--component-switch-gap` | Espacio entre el interruptor y su texto. |
