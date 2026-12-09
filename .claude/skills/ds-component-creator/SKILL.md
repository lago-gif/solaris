---
name: ds-component-creator
description: Crea un componente nuevo de solaris-ds de principio a fin: contrato, tokens, vista previa, código, historias y test, exportación, accesibilidad, Figma y documentación, parando para que una persona apruebe el contrato, los tokens y la vista previa. Úsala cuando haga falta una pieza de interfaz que no existe en src/components. No la uses para cambiar un componente existente (si hace la misma función, se añade una variante o una prop al que existe).
---

# ds-component-creator

## Alcance

Crea **un componente nuevo** con todo lo que `AGENTS.md` exige para darlo por terminado: contrato, tokens de componente, código, historias, test, exportación, revisión de accesibilidad, Figma y fila en `docs/componentes.md`.

- **Un componente nuevo lo aprueba una persona** (`AGENTS.md`, «Permisos»), igual que un token nuevo o un nombre nuevo del prop map. Por eso la skill **para en tres puntos** y espera un «aprobado» explícito: el contrato (paso 2), los tokens (paso 3) y la vista previa (paso 4). Sin aprobación no se sigue ni se supone que «seguro que vale».
- **Misma función → no es componente nuevo.** Antes de crearlo, mira si uno parecido hace lo mismo: se le añade una variante o una prop. Si hace **otra función**, aunque se parezca, es nuevo (un acordeón no es un desplegable).
- **Reutiliza lo que hay**: los componentes del DS que lleve dentro (`composedOf`), los tokens semánticos y los de otros componentes cuando tengan el mismo significado. Nada de valores sueltos, librerías de UI ni SVG sueltos de iconos (solo Tabler Icons).
- **No contradice ningún ADR.** Si choca con uno, para, explica el conflicto y propón un ADR nuevo.
- Usa las otras skills en vez de hacer su trabajo a mano: `ds-a11y-checker` (paso 8) y `components-to-figma` (paso 9), que a su vez necesitan `tokens-to-figma` e `icons-to-figma` ya ejecutadas.
- Trabaja siempre en una rama y termina con una PR. **No fusiona**: lo hace la persona.

## Archivos que lee

- `contracts/*.json`: los contratos que ya existen, como ejemplos de nivel de detalle y para ver qué hace cada componente.
- `contracts/contract.schema.json`: el molde del contrato. Qué campos son obligatorios y qué formato tiene cada uno.
- `docs/prop-map.md`: los nombres de props y variantes correctos y los prohibidos.
- `tokens/tokens.json`: los tokens que ya existen (no se duplica ninguno) y la estructura DTCG que seguirán los nuevos.
- `tokens/README.md`: cómo se crea, se nombra y se usa un token: los tres niveles, la fórmula de nombres, el formato y la lista de comprobación (sección 5), y las «Reglas de uso» (sección 6).

Además, al construirlo:

- `docs/accesibilidad.md`, `docs/componentes.md`, `docs/tokens.md` (la tabla de clases generadas) y `docs/figma-map.md`.
- `src/components/index.ts` y un componente parecido (`Badge.tsx`, `Button.tsx`, sus `.stories.tsx` y `.test.tsx`) como modelo de estructura.
- `src/stories/a11y/keyboard.ts`: las comprobaciones comunes de la historia **Teclado**.

## Pasos

### 1. Comprobar que no existe

1. Busca el nombre en `contracts/` y en `src/components/index.ts` (y su sinónimo: `Alert` ≈ `Toast`, `Modal` ≈ `Dialog`…).
2. Busca un componente que haga **la misma función**. Si existe, **para**: propón añadirle una variante o una prop y no sigas con esta skill.
3. Si existe un contrato o una exportación con ese nombre, para y dilo.
4. Crea la rama `claude/<componente>-…`.

### 2. Escribir el contrato y parar

1. Crea `contracts/<componente>.json` siguiendo `contracts/contract.schema.json`. **`"$schema": "./contract.schema.json"` va en la primera línea** del archivo.
2. Rellénalo **entero**: `name`, `file`, `import`, `purpose`, `neverUseFor`, `props`, `states` (`intrinsic` y `authored`), `anatomy`, `tokens`, `a11y`, `usage`, `governance` y, si lleva otros componentes dentro, `composedOf`; y, sin dejar ninguno vacío:
   - **`guidelines`** (`do`, `dont`, `combinations`): reglas de uso que un script no puede comprobar.
   - **`content`** (`rules`, `examples`): cómo se escribe el texto del componente (tono, longitud, ejemplos buenos).
3. Los **nombres de props y variantes salen de `docs/prop-map.md`**. Si necesitas uno que no está, no lo inventes: propónlo en el contrato como «nombre nuevo del prop map» para que se apruebe.
4. En `tokens` lista los que usará: los que ya existen y los **nuevos** (marcados como tales).
5. Comprueba que el JSON cumple el esquema (por ejemplo, con `ajv` si está disponible, o con el test de contratos del repositorio).
6. **PARA.** Enseña el contrato y pide aprobación. No sigas hasta que se apruebe. Cualquier cambio de contrato después también se aprueba.

### 3. Tokens nuevos y parar

1. Si **no** hacen falta tokens nuevos, pasa al paso 4 y dilo.
2. Si hacen falta, **enséñalos antes de escribirlos en `tokens/tokens.json`**: para cada uno, su ruta y su valor **con la estructura exacta de `tokens/tokens.json`** (`$value`, `$type` en su grupo, `$description` que diga para qué sirve), siguiendo las normas de `tokens/README.md`:
   - **Nivel correcto** y **un nivel solo apunta al de abajo**: un token de componente apunta a un semántico; un semántico, a un primitivo. Los literales solo en primitivos.
   - **Nombre con la fórmula** de su nivel (en inglés, minúsculas, valores de la lista cerrada).
   - **No duplica** otro token con el mismo significado.
   - **Contraste:** si es de texto, icono o borde, indica con qué fondo y cuánto da (4,5:1 texto; 3:1 iconos y bordes).
   - Repasa la lista de la sección 5 de `tokens/README.md` y marca cada punto.
3. **PARA.** Pide aprobación de los tokens. Sin ella, no los añadas.
4. Tras la aprobación: añádelos a `tokens/tokens.json`, ejecuta **`npm run tokens`** (regenera el CSS y `docs/tokens.md`) y `npm run contrast` si hay colores. Sube los archivos generados. Un token nuevo obliga a sincronizar Figma en la misma PR (regla crítica 5): se hará en el paso 9 con `tokens-to-figma`.

### 4. Vista previa y parar

1. Crea una **historia provisional** de Storybook (`src/components/<Componente>.stories.tsx` o `<Componente>.preview.stories.tsx`) con **todos sus estados** (los de `states` del contrato), montada con **su anatomía** (las partes de `anatomy`) y **sus tokens reales** (las clases generadas por `npm run tokens`). No es el componente final: es una maqueta con los tokens aprobados para que se vea.
2. Haz una **captura** de cada estado (Playwright sobre Storybook, `deviceScaleFactor: 2`), súbela a la PR y enséñala.
3. **PARA.** Pide el visto bueno de la vista previa. Los cambios de diseño se hacen aquí, antes de construir.

### 5. Construir el componente

1. Crea `src/components/<Componente>.tsx` (TypeScript estricto, props tipadas, sin `any`) usando **solo las clases de sus tokens de componente** (`bg-<componente>-background-…`, `px-<componente>-padding-x-…`; consulta `docs/tokens.md`) y **los nombres del prop map**. Sin hex, sin paleta de Tailwind, sin valores entre corchetes, sin `px`, sin `size=`/`stroke=` en iconos.
2. Importa los demás componentes de `@/components` y los iconos de `@tabler/icons-react` (se pasan como componente: `iconStart={IconPlus}`).
3. Cumple las 4 reglas desde el principio: elementos nativos, anillo de foco doble (`focus-visible:focus-ring-<componente>`), nombre accesible obligatorio si puede quedar sin texto, alturas que salen de relleno e interlineado.
4. Elimina la historia provisional del paso 4 cuando la definitiva la sustituya.

### 6. Historias y test

1. En `src/components/<Componente>.stories.tsx`: **una historia por estado** (los de `states` del contrato), con nombre en español como las demás (`PorDefecto`, `Variantes`, `ConIcono`, `Desactivado`…) y `title: 'Componentes/<Componente>'`. La **primera** exportada es la principal (la que `components-to-figma` usa de modelo), con `args` reales.
2. Una historia **`Teclado`** si tiene partes interactivas, con `expectFocusRingVisible` y `active` de `src/stories/a11y/keyboard.ts`.
3. En `src/components/<Componente>.test.tsx`: el **test de lógica** (Vitest + Testing Library): qué renderiza según cada prop, que respeta los estados (`disabled`, `isLoading`…), que dispara los eventos y que impone las reglas de accesibilidad que le tocan (nombre accesible, `aria-hidden` en lo decorativo, nivel de encabezado).

### 7. Exportar

Añade a `src/components/index.ts`, siguiendo el formato de las demás líneas:

```ts
export { Nombre } from './Nombre'
export type { NombreProps } from './Nombre'
```

### 8. Accesibilidad

Pasa la skill **`ds-a11y-checker`** sobre el componente y arregla lo que falle hasta que las 4 reglas pasen. Anota en `a11y.notes` del contrato lo que cumple (con la misma forma que en `contracts/button.json`); si hay que cambiar otra parte del contrato, se aprueba (paso 2).

### 9. Figma

1. Si el paso 3 añadió tokens, ejecuta antes **`tokens-to-figma`** (mismo recuento de variables y `syncedAt` nuevo en `figma/variables.json`).
2. Si usa iconos nuevos, **`icons-to-figma`**.
3. Ejecuta `npm run figma-map` y revisa `docs/figma-map.md` y, si hace falta, `figma/reglas.json`.
4. Pasa el componente con **`components-to-figma`**. Eso actualiza `figma/components.json` y `figma/variables.json`.
5. Si Figma no está conectado, **para y dilo**: no marques Figma como hecho.

### 10. Documentar y abrir la PR

1. Añade su fila a `docs/componentes.md` con las 5 columnas (Storybook, Solo tokens, Accesibilidad, Contrato, Figma) en ✅ solo si es verdad.
2. Si hay un archivo o carpeta nuevos de primer nivel, o un ADR, actualiza `AGENTS.md` como indica «Mantenimiento». No copies ahí lo que ya está en otro archivo.
3. Ejecuta `npm run tokens -- --check`, `npm run contrast`, `npm run figma-map -- --check`, `npm run lint`, `npm run build`, `npm run build-storybook` y `npm test`. Repasa además las **5 reglas críticas** de `AGENTS.md`.
4. Abre la **PR** a `main`, en español y sin jerga: qué es el componente, para qué sirve, cómo se nota, capturas de la vista previa y de Figma, **«Decisiones que he tomado»** y el informe de `ds-a11y-checker`. No fusiones.

## Resultado

- **`contracts/<componente>.json`**, con `$schema`, `guidelines` y `content`, aprobado.
- **Tokens nuevos** en `tokens/tokens.json` (si hacían falta), aprobados, con el CSS y `docs/tokens.md` regenerados.
- **`src/components/<Componente>.tsx`**, su **historia** (una por estado, más **Teclado**) y su **test**, exportado en `src/components/index.ts`.
- **El componente en Figma**, con `figma/components.json` y `figma/variables.json` actualizados.
- **Su fila en `docs/componentes.md`**.
- **La PR** con las capturas, las decisiones y el informe de accesibilidad.

## Checklist

Antes de terminar, comprueba y cuenta en el resultado:

- [ ] Comprobado que no existe ni hay otro que haga la misma función.
- [ ] El contrato tiene `$schema` en la primera línea, cumple `contracts/contract.schema.json`, tiene `guidelines` y `content`, y **se aprobó** antes de seguir.
- [ ] Los tokens nuevos (si los hay) siguen la estructura de `tokens.json` y las normas de `tokens/README.md`, **se aprobaron** y se ejecutó `npm run tokens`.
- [ ] La vista previa tenía todos los estados, su anatomía y sus tokens reales, con captura en la PR, y **se aprobó**.
- [ ] El componente solo usa clases de sus tokens de componente y nombres del prop map: 0 valores sueltos, 0 nombres prohibidos.
- [ ] Una historia por estado, una historia **Teclado** si es interactivo, y su test de lógica.
- [ ] Exportado en `src/components/index.ts`, con su tipo de props.
- [ ] `ds-a11y-checker` pasada: las 4 reglas en ✅.
- [ ] En Figma con `components-to-figma`; `figma/components.json`, `figma/variables.json` y `docs/figma-map.md` al día.
- [ ] Fila en `docs/componentes.md` y la documentación afectada actualizada en la misma PR.
- [ ] `npm run tokens -- --check`, `npm run contrast`, `npm run figma-map -- --check`, `npm run lint`, `npm run build`, `npm run build-storybook` y `npm test` pasan.
- [ ] La PR está abierta y **sin fusionar**.
