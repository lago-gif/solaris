# Mapa de Figma

Cómo se convierte cada prop del código en una propiedad de Figma, componente a componente. Sirve para construir los componentes de Figma (`components-to-figma`) y para que quien diseña y quien programa hablen de lo mismo.

> **Este archivo se genera; nadie lo edita a mano.** Sale de los contratos de `contracts/` y de las reglas de [`figma/reglas.json`](../figma/reglas.json) con `npm run figma-map`. Para cambiar algo, cambia el contrato o las reglas y vuelve a generarlo.

Todo lo que acaba en Figma (nombres de propiedades, tipos, valores y nombres de capas) va en inglés, igual que las props del código. Solo la columna "Por qué" está en español.

- **Las propiedades van en el mismo orden que las props del contrato.** La propiedad que existe solo en Figma (`state`) va al final.
- **Un punto al final** (`hint.`) marca el BOOLEAN que muestra u oculta lo que también controla otra propiedad con el mismo nombre (ver [prop-map](./prop-map.md), sección 3).
- **—** en las columnas de Figma: la prop no pasa a Figma.

## Badge

| Prop del código | Figma property | Type | Values | Regla | Por qué |
|---|---|---|---|---|---|
| `variant` | `variant` | VARIANT | `neutral` (default), `info`, `success`, `warning`, `danger` | `fixed-values` | Tiene valores fijos: una variante con el mismo nombre y los mismos valores. |
| `size` | `size` | VARIANT | `sm`, `md` (default) | `fixed-values` | Tiene valores fijos: una variante con el mismo nombre y los mismos valores. |
| `iconStart` | `iconStart` | INSTANCE_SWAP | — | `icon` | Es un icono (nombres de docs/prop-map.md): INSTANCE_SWAP para elegir cuál; si es opcional, un BOOLEAN con el mismo nombre y un punto al final para mostrarlo u ocultarlo. |
| `iconStart` | `iconStart.` | BOOLEAN | — | `icon` | Es un icono (nombres de docs/prop-map.md): INSTANCE_SWAP para elegir cuál; si es opcional, un BOOLEAN con el mismo nombre y un punto al final para mostrarlo u ocultarlo. |
| `children` | `children` | TEXT | — | `text` | Es un texto obligatorio: una propiedad TEXT con el nombre de la prop. |
| `className` | — | — | — | `ignore-identity` | Es de identificación o de colocación en el código (id, ref, className…): en Figma no tiene equivalente. |

**Layers** (anatomy, en orden):

| Layer | Optional |
|---|---|
| `root` | no |
| `iconStart` | yes |
| `label` | no |

## Button

| Prop del código | Figma property | Type | Values | Regla | Por qué |
|---|---|---|---|---|---|
| `variant` | `variant` | VARIANT | `primary` (default), `secondary`, `ghost`, `danger` | `fixed-values` | Tiene valores fijos: una variante con el mismo nombre y los mismos valores. |
| `size` | `size` | VARIANT | `sm`, `md` (default), `lg` | `fixed-values` | Tiene valores fijos: una variante con el mismo nombre y los mismos valores. |
| `iconStart` | `iconStart` | INSTANCE_SWAP | — | `icon` | Es un icono (nombres de docs/prop-map.md): INSTANCE_SWAP para elegir cuál; si es opcional, un BOOLEAN con el mismo nombre y un punto al final para mostrarlo u ocultarlo. |
| `iconStart` | `iconStart.` | BOOLEAN | — | `icon` | Es un icono (nombres de docs/prop-map.md): INSTANCE_SWAP para elegir cuál; si es opcional, un BOOLEAN con el mismo nombre y un punto al final para mostrarlo u ocultarlo. |
| `iconEnd` | `iconEnd` | INSTANCE_SWAP | — | `icon` | Es un icono (nombres de docs/prop-map.md): INSTANCE_SWAP para elegir cuál; si es opcional, un BOOLEAN con el mismo nombre y un punto al final para mostrarlo u ocultarlo. |
| `iconEnd` | `iconEnd.` | BOOLEAN | — | `icon` | Es un icono (nombres de docs/prop-map.md): INSTANCE_SWAP para elegir cuál; si es opcional, un BOOLEAN con el mismo nombre y un punto al final para mostrarlo u ocultarlo. |
| `isLoading` | `isLoading` | VARIANT | `false` (default), `true` | `boolean-changes-look` | Es un true/false que cambia cómo se ve (color, tamaño, ancho o si está activado): una variante con los valores false y true. |
| `fullWidth` | `fullWidth` | VARIANT | `false` (default), `true` | `boolean-changes-look` | Es un true/false que cambia cómo se ve (color, tamaño, ancho o si está activado): una variante con los valores false y true. |
| `children` | `children.` | BOOLEAN | — | `optional-text` | Es un texto opcional: un BOOLEAN con el nombre y un punto al final para mostrarlo u ocultarlo, y un TEXT con el nombre. |
| `children` | `children` | TEXT | — | `optional-text` | Es un texto opcional: un BOOLEAN con el nombre y un punto al final para mostrarlo u ocultarlo, y un TEXT con el nombre. |
| `aria-label` | — | — | — | `ignore-html-attribute` | Es un atributo de HTML: configura el comportamiento o la accesibilidad en el navegador, no cambia el diseño. |
| `aria-labelledby` | — | — | — | `ignore-html-attribute` | Es un atributo de HTML: configura el comportamiento o la accesibilidad en el navegador, no cambia el diseño. |
| `type` | — | — | — | `ignore-html-attribute` | Es un atributo de HTML: configura el comportamiento o la accesibilidad en el navegador, no cambia el diseño. |
| `disabled` | `disabled` | VARIANT | `false` (default), `true` | `boolean-changes-look` | Es un true/false que cambia cómo se ve (color, tamaño, ancho o si está activado): una variante con los valores false y true. |
| `onClick` | — | — | — | `ignore-event` | Es un evento (on…): dice qué hace el código al interactuar, no cómo se ve. |
| `className` | — | — | — | `ignore-identity` | Es de identificación o de colocación en el código (id, ref, className…): en Figma no tiene equivalente. |
| — (only in Figma) | `state` | VARIANT | `default` (default), `hover`, `focus`, `pressed` | `figma-only-state` | Los estados que pone el navegador (hover, foco, pulsado) no son props del código: existen solo en Figma, como una variante, en los componentes que los tienen. |

**Layers** (anatomy, en orden):

| Layer | Optional |
|---|---|
| `root` | no |
| `iconStart` | yes |
| `label` | yes |
| `iconEnd` | yes |

## Card

| Prop del código | Figma property | Type | Values | Regla | Por qué |
|---|---|---|---|---|---|
| `title` | `title.` | BOOLEAN | — | `optional-text` | Es un texto opcional: un BOOLEAN con el nombre y un punto al final para mostrarlo u ocultarlo, y un TEXT con el nombre. |
| `title` | `title` | TEXT | — | `optional-text` | Es un texto opcional: un BOOLEAN con el nombre y un punto al final para mostrarlo u ocultarlo, y un TEXT con el nombre. |
| `headingLevel` | `headingLevel` | VARIANT | `2`, `3` (default), `4`, `5`, `6` | `fixed-values` | Tiene valores fijos: una variante con el mismo nombre y los mismos valores. |
| `description` | `description.` | BOOLEAN | — | `optional-text` | Es un texto opcional: un BOOLEAN con el nombre y un punto al final para mostrarlo u ocultarlo, y un TEXT con el nombre. |
| `description` | `description` | TEXT | — | `optional-text` | Es un texto opcional: un BOOLEAN con el nombre y un punto al final para mostrarlo u ocultarlo, y un TEXT con el nombre. |
| `iconStart` | `iconStart` | INSTANCE_SWAP | — | `icon` | Es un icono (nombres de docs/prop-map.md): INSTANCE_SWAP para elegir cuál; si es opcional, un BOOLEAN con el mismo nombre y un punto al final para mostrarlo u ocultarlo. |
| `iconStart` | `iconStart.` | BOOLEAN | — | `icon` | Es un icono (nombres de docs/prop-map.md): INSTANCE_SWAP para elegir cuál; si es opcional, un BOOLEAN con el mismo nombre y un punto al final para mostrarlo u ocultarlo. |
| `children` | `children` | BOOLEAN | — | `slot` | Es un hueco para otro contenido: un BOOLEAN con el mismo nombre que enseña u oculta el hueco. |
| `footer` | `footer` | BOOLEAN | — | `slot` | Es un hueco para otro contenido: un BOOLEAN con el mismo nombre que enseña u oculta el hueco. |
| `className` | — | — | — | `ignore-identity` | Es de identificación o de colocación en el código (id, ref, className…): en Figma no tiene equivalente. |

**Layers** (anatomy, en orden):

| Layer | Optional |
|---|---|
| `root` | no |
| `header` | yes |
| `iconStart` | yes |
| `title` | yes |
| `description` | yes |
| `body` | yes |
| `footer` | yes |

## Dialog

| Prop del código | Figma property | Type | Values | Regla | Por qué |
|---|---|---|---|---|---|
| `open` | — | — | — | `ignore-html-attribute` | Es un atributo de HTML: configura el comportamiento o la accesibilidad en el navegador, no cambia el diseño. |
| `onClose` | — | — | — | `ignore-event` | Es un evento (on…): dice qué hace el código al interactuar, no cómo se ve. |
| `title` | `title` | TEXT | — | `text` | Es un texto obligatorio: una propiedad TEXT con el nombre de la prop. |
| `description` | `description.` | BOOLEAN | — | `optional-text` | Es un texto opcional: un BOOLEAN con el nombre y un punto al final para mostrarlo u ocultarlo, y un TEXT con el nombre. |
| `description` | `description` | TEXT | — | `optional-text` | Es un texto opcional: un BOOLEAN con el nombre y un punto al final para mostrarlo u ocultarlo, y un TEXT con el nombre. |
| `children` | `children` | BOOLEAN | — | `slot` | Es un hueco para otro contenido: un BOOLEAN con el mismo nombre que enseña u oculta el hueco. |
| `footer` | `footer` | BOOLEAN | — | `slot` | Es un hueco para otro contenido: un BOOLEAN con el mismo nombre que enseña u oculta el hueco. |
| `className` | — | — | — | `ignore-identity` | Es de identificación o de colocación en el código (id, ref, className…): en Figma no tiene equivalente. |

**Layers** (anatomy, en orden):

| Layer | Optional |
|---|---|
| `root` | no |
| `header` | no |
| `title` | no |
| `description` | yes |
| `close` | no |
| `body` | yes |
| `footer` | yes |

## Input

| Prop del código | Figma property | Type | Values | Regla | Por qué |
|---|---|---|---|---|---|
| `label` | `label` | TEXT | — | `text` | Es un texto obligatorio: una propiedad TEXT con el nombre de la prop. |
| `hint` | `hint.` | BOOLEAN | — | `optional-text` | Es un texto opcional: un BOOLEAN con el nombre y un punto al final para mostrarlo u ocultarlo, y un TEXT con el nombre. |
| `hint` | `hint` | TEXT | — | `optional-text` | Es un texto opcional: un BOOLEAN con el nombre y un punto al final para mostrarlo u ocultarlo, y un TEXT con el nombre. |
| `invalid` | `invalid` | VARIANT | `false` (default), `true` | `boolean-changes-look` | Es un true/false que cambia cómo se ve (color, tamaño, ancho o si está activado): una variante con los valores false y true. |
| `errorMessage` | `errorMessage.` | BOOLEAN | — | `optional-text` | Es un texto opcional: un BOOLEAN con el nombre y un punto al final para mostrarlo u ocultarlo, y un TEXT con el nombre. |
| `errorMessage` | `errorMessage` | TEXT | — | `optional-text` | Es un texto opcional: un BOOLEAN con el nombre y un punto al final para mostrarlo u ocultarlo, y un TEXT con el nombre. |
| `iconStart` | `iconStart` | INSTANCE_SWAP | — | `icon` | Es un icono (nombres de docs/prop-map.md): INSTANCE_SWAP para elegir cuál; si es opcional, un BOOLEAN con el mismo nombre y un punto al final para mostrarlo u ocultarlo. |
| `iconStart` | `iconStart.` | BOOLEAN | — | `icon` | Es un icono (nombres de docs/prop-map.md): INSTANCE_SWAP para elegir cuál; si es opcional, un BOOLEAN con el mismo nombre y un punto al final para mostrarlo u ocultarlo. |
| `required` | `required` | BOOLEAN | — | `boolean-shows-part` | Es un true/false que solo enseña u oculta una parte (required enseña la marca de obligatorio): BOOLEAN con el mismo nombre. |
| `disabled` | `disabled` | VARIANT | `false` (default), `true` | `boolean-changes-look` | Es un true/false que cambia cómo se ve (color, tamaño, ancho o si está activado): una variante con los valores false y true. |
| `type` | — | — | — | `ignore-html-attribute` | Es un atributo de HTML: configura el comportamiento o la accesibilidad en el navegador, no cambia el diseño. |
| `value` | — | — | — | `ignore-data` | Es un dato que escribe o recibe quien usa el componente, no una decisión de diseño. |
| `defaultValue` | — | — | — | `ignore-data` | Es un dato que escribe o recibe quien usa el componente, no una decisión de diseño. |
| `onChange` | — | — | — | `ignore-event` | Es un evento (on…): dice qué hace el código al interactuar, no cómo se ve. |
| `placeholder` | — | — | — | `ignore-html-attribute` | Es un atributo de HTML: configura el comportamiento o la accesibilidad en el navegador, no cambia el diseño. |
| `id` | — | — | — | `ignore-identity` | Es de identificación o de colocación en el código (id, ref, className…): en Figma no tiene equivalente. |
| `className` | — | — | — | `ignore-identity` | Es de identificación o de colocación en el código (id, ref, className…): en Figma no tiene equivalente. |
| — (only in Figma) | `state` | VARIANT | `default` (default), `hover`, `focus`, `pressed` | `figma-only-state` | Los estados que pone el navegador (hover, foco, pulsado) no son props del código: existen solo en Figma, como una variante, en los componentes que los tienen. |

**Layers** (anatomy, en orden):

| Layer | Optional |
|---|---|
| `root` | no |
| `label` | no |
| `required-mark` | yes |
| `box` | no |
| `iconStart` | yes |
| `field` | no |
| `hint` | yes |
| `errorMessage` | yes |

## Switch

| Prop del código | Figma property | Type | Values | Regla | Por qué |
|---|---|---|---|---|---|
| `label` | `label` | TEXT | — | `text` | Es un texto obligatorio: una propiedad TEXT con el nombre de la prop. |
| `checked` | `checked` | VARIANT | `false`, `true` | `boolean-changes-look` | Es un true/false que cambia cómo se ve (color, tamaño, ancho o si está activado): una variante con los valores false y true. |
| `defaultChecked` | — | — | — | `ignore-data` | Es un dato que escribe o recibe quien usa el componente, no una decisión de diseño. |
| `onChange` | — | — | — | `ignore-event` | Es un evento (on…): dice qué hace el código al interactuar, no cómo se ve. |
| `disabled` | `disabled` | VARIANT | `false` (default), `true` | `boolean-changes-look` | Es un true/false que cambia cómo se ve (color, tamaño, ancho o si está activado): una variante con los valores false y true. |
| `name` | — | — | — | `ignore-data` | Es un dato que escribe o recibe quien usa el componente, no una decisión de diseño. |
| `id` | — | — | — | `ignore-identity` | Es de identificación o de colocación en el código (id, ref, className…): en Figma no tiene equivalente. |
| `className` | — | — | — | `ignore-identity` | Es de identificación o de colocación en el código (id, ref, className…): en Figma no tiene equivalente. |
| — (only in Figma) | `state` | VARIANT | `default` (default), `hover`, `focus`, `pressed` | `figma-only-state` | Los estados que pone el navegador (hover, foco, pulsado) no son props del código: existen solo en Figma, como una variante, en los componentes que los tienen. |

**Layers** (anatomy, en orden):

| Layer | Optional |
|---|---|
| `root` | no |
| `input` | no |
| `track` | no |
| `thumb` | no |
| `label` | no |

## Textarea

| Prop del código | Figma property | Type | Values | Regla | Por qué |
|---|---|---|---|---|---|
| `label` | `label` | TEXT | — | `text` | Es un texto obligatorio: una propiedad TEXT con el nombre de la prop. |
| `hint` | `hint.` | BOOLEAN | — | `optional-text` | Es un texto opcional: un BOOLEAN con el nombre y un punto al final para mostrarlo u ocultarlo, y un TEXT con el nombre. |
| `hint` | `hint` | TEXT | — | `optional-text` | Es un texto opcional: un BOOLEAN con el nombre y un punto al final para mostrarlo u ocultarlo, y un TEXT con el nombre. |
| `invalid` | `invalid` | VARIANT | `false` (default), `true` | `boolean-changes-look` | Es un true/false que cambia cómo se ve (color, tamaño, ancho o si está activado): una variante con los valores false y true. |
| `errorMessage` | `errorMessage.` | BOOLEAN | — | `optional-text` | Es un texto opcional: un BOOLEAN con el nombre y un punto al final para mostrarlo u ocultarlo, y un TEXT con el nombre. |
| `errorMessage` | `errorMessage` | TEXT | — | `optional-text` | Es un texto opcional: un BOOLEAN con el nombre y un punto al final para mostrarlo u ocultarlo, y un TEXT con el nombre. |
| `rows` | — | — | — | `ignore-html-attribute` | Es un atributo de HTML: configura el comportamiento o la accesibilidad en el navegador, no cambia el diseño. |
| `required` | `required` | BOOLEAN | — | `boolean-shows-part` | Es un true/false que solo enseña u oculta una parte (required enseña la marca de obligatorio): BOOLEAN con el mismo nombre. |
| `disabled` | `disabled` | VARIANT | `false` (default), `true` | `boolean-changes-look` | Es un true/false que cambia cómo se ve (color, tamaño, ancho o si está activado): una variante con los valores false y true. |
| `value` | — | — | — | `ignore-data` | Es un dato que escribe o recibe quien usa el componente, no una decisión de diseño. |
| `defaultValue` | — | — | — | `ignore-data` | Es un dato que escribe o recibe quien usa el componente, no una decisión de diseño. |
| `onChange` | — | — | — | `ignore-event` | Es un evento (on…): dice qué hace el código al interactuar, no cómo se ve. |
| `placeholder` | — | — | — | `ignore-html-attribute` | Es un atributo de HTML: configura el comportamiento o la accesibilidad en el navegador, no cambia el diseño. |
| `maxLength` | — | — | — | `ignore-html-attribute` | Es un atributo de HTML: configura el comportamiento o la accesibilidad en el navegador, no cambia el diseño. |
| `id` | — | — | — | `ignore-identity` | Es de identificación o de colocación en el código (id, ref, className…): en Figma no tiene equivalente. |
| `className` | — | — | — | `ignore-identity` | Es de identificación o de colocación en el código (id, ref, className…): en Figma no tiene equivalente. |
| — (only in Figma) | `state` | VARIANT | `default` (default), `hover`, `focus`, `pressed` | `figma-only-state` | Los estados que pone el navegador (hover, foco, pulsado) no son props del código: existen solo en Figma, como una variante, en los componentes que los tienen. |

**Layers** (anatomy, en orden):

| Layer | Optional |
|---|---|
| `root` | no |
| `label` | no |
| `required-mark` | yes |
| `field` | no |
| `hint` | yes |
| `errorMessage` | yes |

## Toast

| Prop del código | Figma property | Type | Values | Regla | Por qué |
|---|---|---|---|---|---|
| `variant` | `variant` | VARIANT | `neutral` (default), `info`, `success`, `warning`, `danger` | `fixed-values` | Tiene valores fijos: una variante con el mismo nombre y los mismos valores. |
| `title` | `title.` | BOOLEAN | — | `optional-text` | Es un texto opcional: un BOOLEAN con el nombre y un punto al final para mostrarlo u ocultarlo, y un TEXT con el nombre. |
| `title` | `title` | TEXT | — | `optional-text` | Es un texto opcional: un BOOLEAN con el nombre y un punto al final para mostrarlo u ocultarlo, y un TEXT con el nombre. |
| `children` | `children` | BOOLEAN | — | `slot` | Es un hueco para otro contenido: un BOOLEAN con el mismo nombre que enseña u oculta el hueco. |
| `onClose` | `close.` | BOOLEAN | — | `optional-close` | Es la acción de cerrar y es opcional: con onClose aparece el botón de cerrar. En Figma, un BOOLEAN para mostrarlo u ocultarlo (si onClose es obligatorio, el botón siempre está y se ignora, como el resto de eventos). |
| `className` | — | — | — | `ignore-identity` | Es de identificación o de colocación en el código (id, ref, className…): en Figma no tiene equivalente. |

**Layers** (anatomy, en orden):

| Layer | Optional |
|---|---|
| `root` | no |
| `icon` | no |
| `title` | yes |
| `message` | no |
| `close` | yes |
