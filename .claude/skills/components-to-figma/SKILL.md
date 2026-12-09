---
name: components-to-figma
description: Pasa un componente de solaris-ds del código a Figma, con sus propiedades según docs/figma-map.md, su aspecto según su historia principal de Storybook y sus variantes en una cuadrícula con filas y columnas agrupadas. Úsala cuando haya que crear o actualizar un componente en Figma, o cuando cambie su contrato, su mapa o su historia y Figma quede desfasado. No crea el contrato (eso es ds-component-creator) ni pasa tokens ni iconos.
---

# components-to-figma

## Alcance

Pinta en Figma **un componente**. Las **propiedades** (nombres, tipos, valores y orden) las decide `docs/figma-map.md`; **cómo se ve** (contenido, iconos, qué está visible por defecto) lo decide su **historia principal de Storybook**. La skill no cambia ninguna de las dos cosas: si algo está mal, se arregla en el contrato, en `figma/reglas.json` o en la historia, y se vuelve a ejecutar.

- **Requisito:** `tokens-to-figma` e `icons-to-figma` ya ejecutadas, y en Figma los componentes que lleva dentro (`composedOf` del contrato). Sin variables o sin iconos, para y dilo: no dibujes con valores sueltos ni con iconos a mano.
- **No cubre** crear el contrato del componente (`ds-component-creator`), ni los tokens, ni los iconos.
- Usa el conector de Figma que esté conectado. Con el MCP: `create_session`, y cargar `figma-use` y `figma-generate-library` antes de cada `use_figma`. Si no hay ninguno, para y dilo; no inventes un resultado.

## Archivos que lee

- `docs/figma-map.md`, **después de ejecutar `npm run figma-map`**: las propiedades de Figma de cada prop y los nombres de las capas.
- `contracts/<componente>.json`: `composedOf`, `states.authored`, `anatomy`, `tokens`.
- `src/components/<Componente>.stories.tsx`: la historia principal y las demás historias.
- `figma/variables.json`: los ids de variables y de estilos de texto y de efecto.
- `figma/components.json`: los componentes que ya están en Figma (ver "Resultado").

## Antes de dibujar

1. **Componentes de dentro.** Si el contrato tiene `composedOf`, comprueba en `figma/components.json` que esos componentes ya están en Figma. Si falta alguno, **para y di cuál hay que pasar antes**. Nunca se dibuja a mano un componente que ya existe.
2. **Modelo.** Abre la historia principal en Storybook (`npm run storybook`) y haz una captura (Playwright). Es el modelo: el componente en Figma tiene que verse igual. La historia principal es la primera que exporta el archivo `.stories.tsx` (la `Default` o la que haga de ella).
3. **Mapa al día.** Ejecuta `npm run figma-map -- --check`. Si falla, ejecuta `npm run figma-map` primero.
4. **Lo que no está resuelto.** Si algo del mapa no está resuelto y **cambia cómo se ve** el componente (una excepción pendiente, una prop sin regla), **para y pregunta**. Lo que no cambia cómo se ve (el orden de una etiqueta, un margen de la cuadrícula) lo decides tú y lo apuntas en la PR, en una lista **«Decisiones que he tomado»**.

## Pasos

### 1. Nombres

Todo lo que se crea en Figma se nombra **en inglés**: páginas, marcos, capas, propiedades, valores y etiquetas. Solo el **contenido de ejemplo** (los textos que salen de las historias) va en el idioma de la historia.

### 2. Página y propiedades

- **Una página por componente**, con el nombre del componente (`Button`). Si existe, se actualiza; no se duplica.
- Las propiedades, **exactamente como dice el mapa**: nombre, tipo (VARIANT, BOOLEAN, TEXT, INSTANCE_SWAP), valores y **orden**. Incluida `state`, que solo existe en Figma. Las filas «—» del mapa no pasan.
- **Valor por defecto** de cada propiedad y **contenido de ejemplo** (textos, iconos, lo que va en `children` o `footer`): salen de las **args de la historia principal**. Nunca se inventan ni salen del valor por defecto del contrato. Si una variante necesita otro texto, sale de **su propia historia**. Lo que la historia no pone, no se pone.
- La variante por defecto es la primera del component set en el panel de capas.

### 3. Capas

- Con los nombres de `anatomy` del contrato, **en inglés y en camelCase como las props** (`container`, `icon`, `label`). Las del mapa (`root`, `iconStart`, `label`…) se usan tal cual.
- **Auto layout** en el componente y en sus capas.
- **Lo que lleva dentro otro componente** (un botón de cerrar, los botones de un footer) es una **instancia** de ese componente de Figma, con sus propiedades puestas como en el código (la historia lo dice).
- **Los iconos son instancias de la página Icons** (`INSTANCE_SWAP`). Si falta uno, dime cuál y añádelo con `icons-to-figma`.

### 4. Texto y variables

- **Cada componente tiene sus propios estilos de texto**, con nombre `<componente>/<papel>` (`button/sm`, `input/label`, `input/field`, `input/hint`, `card/title`, `dialog/description`…). **No se usan los estilos genéricos** (`display`, `heading`, `title`, `body`, `label`, `caption`) dentro de un componente; solo valen para el `Title` y las etiquetas lilas de la cuadrícula, que son del documento.
- Cómo se crea un estilo propio: **tamaño, interlineado y peso enlazados a los tokens del componente** que existan (`input/font-size`, `card/title/line-height`…). Lo que el componente no tokeniza (por ejemplo, el interlineado de la etiqueta de un Input) se copia del estilo genérico que coincide, con su misma variable, para que el aspecto no cambie. Si ningún estilo genérico coincide (por ejemplo, la ayuda con tamaño `label` y peso normal), se crea con interlineado 150 % sin enlazar y se anota como decisión en la PR.
- Los estilos nuevos se apuntan en `textStyles` de `figma/variables.json`. Si un componente que ya está en Figma usa un estilo genérico, se sustituye por el suyo (mismo aspecto) y se comprueba con una auditoría de estilos antes de cerrar.
- **Colores, espacios, radius, sombras y border width enlazados a variables** (los ids están en `figma/variables.json`), nunca valores sueltos. Las medidas de un componente (ancho, alto) no tienen tokens.

### 5. Cuadrícula de variantes

Todo va dentro de **un único marco blanco** con esquinas redondeadas y margen por dentro, que **se llama como el componente**. Dentro, de arriba abajo:

1. **`Title`**: el nombre del componente, título grande y en negrita (el estilo de texto más grande en negrita; sin descripción).
2. **`Divider`**: una línea fina gris de lado a lado.
3. **La cuadrícula** (capa `Grid`, sin auto layout, con las capas colocadas por coordenadas calculadas de los tamaños reales de las casillas).

**Nada queda fuera del marco.** El marco se ajusta a su contenido.

- **Sin variantes** (el mapa no tiene ninguna VARIANT): un solo componente dentro del marco, sin cuadrícula.
- **El component set es la propia cuadrícula**: las variantes van dentro, ordenadas en filas y columnas. Las etiquetas, los corchetes y las líneas van **fuera del component set, pero dentro del marco**.

**Filas y columnas** se agrupan de la misma forma, en niveles, uno por propiedad VARIANT del mapa (los BOOLEAN, TEXT e INSTANCE_SWAP no crean filas ni columnas):

- **Filas:** las dos primeras VARIANT del mapa, en su orden. La primera es el grupo de fuera y la segunda, el de dentro. Por ejemplo, `variant` agrupa a `primary`, `secondary`, `ghost` y `danger`, y dentro de cada una van `sm`, `md` y `lg`. Con una sola VARIANT, hay un solo nivel de filas.
- **Columnas:** las demás VARIANT del mapa, en su orden, **cada una un nivel de grupo** (por ejemplo `fullWidth`). Las booleanas que no son estados (`fullWidth`) son un nivel de grupo.
  - **Último nivel:** cada valor de `state` y, después, **una columna por cada booleana que sea un estado del contrato** (`states.authored`, como `disabled`, `isLoading` o `invalid`), con `state` en su valor por defecto y el resto de propiedades en el suyo. Si el componente no tiene `state`, el último nivel empieza por una columna con todo en su valor por defecto, que se etiqueta `default`.
  - **Todos los grupos de un mismo nivel tienen las mismas columnas.**
  - Sin ninguna columna que repartir (ni `state` ni estados), hay una sola columna.

**Etiquetas** (capas `Label`), pequeñas, en lila, centradas con su fila, columna o grupo:

- **El nombre de la propiedad no aparece nunca solo**: ni como título de un nivel, ni de una fila, ni de una columna. Cada etiqueta lleva **solo el valor**: `primary`, `sm`, `md`, `hover`.
- **Si los valores son `false` y `true`**, la etiqueta lleva el nombre, dos puntos y el valor, porque solos no se entienden: `fullWidth: false`, `disabled: true`, `isLoading: true`.

**Corchetes** (capa `Bracket`): cada grupo tiene una línea lila en forma de corchete que **abarca todo lo que contiene**: horizontal y **encima** en las columnas, vertical y **a la izquierda** en las filas. Su etiqueta va centrada junto al corchete.

**Casillas:**

- Cada variante, **centrada en su casilla**.
- Las casillas de una misma columna tienen el **mismo ancho** y las de una misma fila el **mismo alto**; las de `fullWidth: true` son más anchas.
- Una **línea discontinua lila** (capa `Separator`) separa cada casilla, en horizontal y en vertical.

El lila, el gris de la línea y el blanco del marco son del **documento de Figma**, no del componente: usa las variables semánticas que resuelven a blanco y a gris (el gris, `color/border/neutral`) y, como el lila no tiene token, un color fijo solo en estas capas de la cuadrícula (nunca dentro del componente). Anótalo en la PR como decisión.

## Al acabar

1. **Captura de cada variante principal** (la de la historia principal y, si hay, las de sus otras historias) y ponla **al lado de su captura de Storybook**. Si no se parecen (contenido, tamaño, color, texto, qué se ve y qué no), arréglalo antes de seguir.
2. **Captura de la cuadrícula**: comprueba que el título y la línea están dentro del marco, que no hay casillas vacías ni variantes fuera de su sitio, y que cada grupo tiene su corchete y su etiqueta.
3. Actualiza `figma/variables.json` (`syncedAt`, ids nuevos), `figma/components.json` y la columna **Figma** de `docs/componentes.md` (créala si no existe: ✅ cuando el componente está en `figma/components.json`).
4. Ejecuta `npm run figma-map -- --check` y `npm run build`.

## Resultado

- **El componente en Figma**, en su página, dentro de su marco.
- **`figma/variables.json`** actualizado.
- **`figma/components.json`**: por cada componente, la clave, su archivo de código y sus propiedades **tal como han quedado en Figma** (nombre, tipo, valores, valor por defecto y orden):

```json
{
  "syncedAt": "2026-12-09T10:00:00Z",
  "fileKey": "AS8wD1yesyFR18gwpaJ4eZ",
  "components": {
    "Button": {
      "key": "abc123…",
      "nodeId": "30:2",
      "file": "src/components/Button.tsx",
      "properties": [
        { "name": "variant", "type": "VARIANT", "values": ["primary", "secondary", "ghost", "danger"], "default": "primary" },
        { "name": "iconStart", "type": "INSTANCE_SWAP", "default": "Plus" },
        { "name": "children", "type": "TEXT", "default": "Añadir cita" }
      ]
    }
  }
}
```

- **La columna Figma de `docs/componentes.md`.**
- En la PR, la lista **«Decisiones que he tomado»**.

## Checklist

Antes de terminar, comprueba y cuenta en el resultado:

- [ ] Se ve igual que su historia de Storybook (capturas lado a lado).
- [ ] Todos los nombres en Figma están en inglés (el contenido de ejemplo, no).
- [ ] Cada propiedad es igual que en el mapa (nombre, tipo, valores y orden), con el valor por defecto de la historia principal.
- [ ] Ningún texto ni contenido inventado: todo sale de las historias.
- [ ] Los componentes de dentro son instancias, y los iconos, instancias de la página Icons.
- [ ] Los textos del componente usan estilos propios (`<componente>/<papel>`), con tamaño, interlineado y peso enlazados a sus tokens, y ninguno usa un estilo genérico.
- [ ] Ningún valor suelto en el componente: colores, espacios, radius, sombras y border width, enlazados a variables.
- [ ] Las capas tienen los nombres de `anatomy`, en inglés y camelCase.
- [ ] La cuadrícula está dentro de un marco con el nombre del componente, con `Title` y `Divider` (sin descripción) y nada fuera del marco.
- [ ] Las filas y las columnas están agrupadas por niveles, con cada grupo con su `Bracket` y su `Label` lila.
- [ ] Ningún nombre de propiedad suelto: solo el valor, salvo en las de `false` y `true`, que llevan «nombre: valor».
- [ ] Hay una línea discontinua lila (`Separator`) entre cada casilla.
- [ ] Todos los grupos de un mismo nivel tienen las mismas columnas; no hay casillas vacías.
- [ ] `figma/components.json`, `figma/variables.json` y `docs/componentes.md` actualizados.
