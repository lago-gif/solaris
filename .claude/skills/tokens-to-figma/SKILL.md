---
name: tokens-to-figma
description: Pasa todos los tokens de solaris-ds (color, espaciado, radios, bordes, tipografía, sombras) a Figma como variables, estilos de texto y una página Foundations. Úsala cuando haya que crear o actualizar las variables de Figma desde tokens/tokens.json, cuando cambie un token y Figma quede desfasado, o cuando alguien pida "sincronizar los tokens con Figma". No pasa iconos ni componentes.
---

# tokens-to-figma

## Alcance

Pasa los **tokens** a Figma. Los iconos los pasa `icons-to-figma` y los componentes, `components-to-figma`: si la tarea es de uno de ellos, usa esa skill.

La fuente es siempre el código. Nunca se cambia un valor en Figma para "arreglarlo": se cambia `tokens/tokens.json`, se ejecuta `npm run tokens` y se vuelve a sincronizar.

## Conector

Usa el que esté conectado, en este orden:

1. **MCP de Figma**: crea la sesión con `create_session` y carga la skill `figma-use` antes de cada `use_figma`. Para la estructura y los guiones de variables, apóyate en `figma-generate-library`.
2. **figma-cli**, si no hay MCP.

Si no hay ninguno, para y dilo: no inventes un resultado. Pide el enlace del archivo de Figma si no lo tienes.

## Archivos que lee

- `tokens/*.json`: `tokens.json` (los valores) y `contrast-pairs.json` (qué colores van juntos).
- `tokens/README.md`: cómo se nombran y se usan los tokens.
- `src/styles/tokens.css`: el nombre CSS real de cada token y sus valores ya resueltos.
- `src/styles/theme.css`: la variable de uso (la de Tailwind) de cada token semantic y component.

## Pasos

### 1. Colecciones y carpetas

Crea tres colecciones con estos nombres: **Primitives**, **Semantic** y **Component**. Cada variable lleva el nombre del código, sin la capa, y con `/` para formar carpetas:

| En `tokens.json` | Colección | Variable en Figma |
|---|---|---|
| `primitive.color.gray.50` | Primitives | `color/gray/50` |
| `semantic.color.background.brand` | Semantic | `color/background/brand` |
| `component.button.background.brand` | Component | `button/background/brand` |

`$root` no suma un nivel: `semantic.color.background.brand.$root` es `color/background/brand`.

**Los breakpoints no se pasan.** Son de código (media queries) y en Figma no se usan.

### 2. Alias

- Los valores de **Semantic** son alias de **Primitives**.
- Los valores de **Component** son alias de **Semantic**.
- Solo Primitives guarda valores reales. Crea las variables por capas (primero Primitives, luego Semantic y luego Component) para que cada alias tenga a qué apuntar.

Valores reales de Primitives:

| Tipo en código | Tipo en Figma | Cómo se convierte |
|---|---|---|
| color (OKLCH) | `COLOR` | A RGB de sRGB con el canal alfa; lo que salga de gama se ajusta al límite. |
| dimension en `rem` o `px` | `FLOAT` | A píxeles (1rem = 16px). |
| stroke-width (número) | `FLOAT` | Tal cual. |
| font-family | `STRING` | Solo el nombre de la familia: `Atkinson Hyperlegible Next` (la primera de la lista, sin la pila de respaldo). |
| font-weight | `FLOAT` | 400, 500, 600 o 700. |
| sombras | no es variable | Figma no guarda sombras en variables: crea un estilo de efecto por sombra, con su mismo nombre. |

### 3. Dónde se ofrece cada variable (scopes)

- **Primitives**: ninguna se ofrece (`scopes = []`). Quien diseña usa Semantic.
- **Color**, según lo que pinta (lo dice su nombre):

| Nombre | Scopes |
|---|---|
| `background` | `FRAME_FILL`, `SHAPE_FILL` |
| `text` | `TEXT_FILL` |
| `border` | `STROKE_COLOR` |
| `icon` | solo `STROKE_COLOR`: se usa en el trazo de los vectores, nunca como relleno |

- **Dimensiones**: la que corresponda (`GAP` para espacios, `CORNER_RADIUS`, `STROKE_FLOAT`, `WIDTH_HEIGHT`, `FONT_SIZE`, `LINE_HEIGHT`, `FONT_WEIGHT`, `FONT_FAMILY`).

### 4. Sintaxis de código

Cada variable guarda en la sintaxis de código **WEB** (CSS) el nombre que tiene en el código, para que quien la inspeccione en Figma vea lo mismo que en el código:

- Busca en `src/styles/theme.css` la variable de uso cuyo valor sea `var(--semantic-…)` o `var(--component-…)` del token. Ejemplo: `color/background/brand` → `var(--color-background-brand)`.
- Si no tiene variable de uso (todas las primitivas y la tipografía semantic), usa su variable de `tokens.css`: `color/gray/50` → `var(--primitive-color-gray-50)`.

### 5. Estilos de texto

Crea un estilo por cada grupo de `semantic.typography` (display, heading, title, body, label, caption), con el nombre del grupo. Enlaza cada propiedad a su variable, y cada variable con el tipo que Figma necesita:

| Propiedad | Variable | Tipo | Valor |
|---|---|---|---|
| font-family | `font-family/sans` | texto | `Atkinson Hyperlegible Next` |
| font-weight | `font-weight/…` | número | 400, 500, 600 o 700 |
| font-size | `font-size/…` | número en píxeles | `rem` × 16: 1.5rem → 24 |
| line-height | `line-height/…` | número en píxeles | `rem` × 16: 1.5rem → 24 |

Figma solo enlaza el tamaño y el interlineado en píxeles, por eso se convierten los `rem` del código. La fuente hay que cargarla en Figma antes de crear el estilo; si `Atkinson Hyperlegible Next` no está disponible, dilo en el resultado.

### 6. Estilos de texto de componente

Hay componentes cuyo texto combina el tamaño y el interlineado de un estilo con el peso de otro, y ningún estilo semantic coincide (el `Button`: tamaño de `body` con el peso de `label`). Para que el texto siga a un estilo en Figma, y no quede suelto, crea un estilo por tamaño con el nombre `<componente>/<tamaño>` (`button/sm`, `button/md`, `button/lg`).

- **Cuándo:** el componente tiene en `tokens.json` `font-size` y `line-height` por tamaño y un `font-weight` propio. Hoy solo `button`. `badge` también necesita estilos propios (`badge/sm` y `badge/md`: tamaño y peso enlazados a sus variables) pero no tiene token de interlineado: el código hereda 1,5 del texto, así que el estilo lleva un interlineado del 150 % sin enlazar. Los demás componentes usan los estilos semantic tal cual.
- **Cómo:** igual que los estilos de texto de la sección 5, pero enlazando `font-size`, `line-height` y `font-weight` a las variables del **componente** (`button/font-size/md`, `button/line-height/md`, `button/font-weight`) y `font-family` a `font-family/sans`. No hace falta ningún token nuevo.
- **Por qué:** si cambia un token del Button (o el estilo en que se apoya), el texto del Button cambia con él, y los tres tamaños mantienen el mismo peso que en el código.
- **Se guardan** en `textStyles` de `figma/variables.json`, con su nombre completo (`button/md`).

### 7. Página Foundations

Crea (o rehaz) una página **Foundations** (en inglés, como todo lo que se crea en Figma) con los tokens documentados de forma visual, sin dibujar a mano nada que ya sea un token: todo enlazado a las variables.

- **Color**: muestras agrupadas por rol, con el nombre y el valor.
- **Tipografía**: una muestra por estilo de texto, con su tamaño y su interlineado.
- **Espaciado, radios y bordes**: ejemplos a escala.
- **Sombras**: una tarjeta por estilo de efecto.

## Resultado

- Las **variables** de las tres colecciones.
- Los **estilos de texto** y los de efecto.
- La página **Foundations**.
- `figma/variables.json`, que se crea o se reescribe con:

```json
{
  "syncedAt": "2026-01-31T10:00:00.000Z",
  "fileKey": "…",
  "tool": "figma-mcp",
  "collections": {
    "Primitives": { "id": "…", "variables": { "color/gray/50": "…" } },
    "Semantic": { "id": "…", "variables": {} },
    "Component": { "id": "…", "variables": {} }
  },
  "textStyles": { "body": "…" },
  "effectStyles": { "elevation/sm": "…" }
}
```

`syncedAt` es la fecha y hora reales de la sincronización (ISO 8601). Cada variable guarda su id de Figma, para actualizar sin duplicar.

## Checklist

Antes de terminar, comprueba y cuenta en el resultado:

- [ ] `npm run tokens -- --check` pasa: el CSS está al día con `tokens.json`.
- [ ] El número de variables de cada colección coincide con el de tokens de su capa en `tokens.json` (menos los breakpoints y las sombras).
- [ ] Ninguna variable de Semantic o Component tiene un valor propio: todas son alias.
- [ ] Los nombres son los del código, con carpetas, y no queda ninguna variable duplicada.
- [ ] Todas las variables llevan sintaxis de código WEB, y un ejemplo coincide con `theme.css` (`var(--color-background-brand)`).
- [ ] Las variables `icon` solo tienen `STROKE_COLOR`; las primitivas no se ofrecen en ningún selector.
- [ ] Los 6 estilos de texto tienen sus 4 propiedades enlazadas, con los tipos y las unidades de la tabla (px, no rem).
- [ ] Cada componente que lo necesita tiene sus estilos de texto por tamaño (`button/sm`, `button/md`, `button/lg`), enlazados a las variables del componente.
- [ ] La página Foundations existe y sus muestras usan las variables.
- [ ] `figma/variables.json` existe, es JSON válido y `syncedAt` tiene la fecha de hoy.
- [ ] Un breakpoint no aparece en Figma.
- [ ] Si algo se ha tenido que corregir a mano en Figma, se ha dicho en el resultado.
