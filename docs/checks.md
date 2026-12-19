# Los 5 checks

`npm run checks` convierte las 5 reglas críticas de `AGENTS.md` en comprobaciones automáticas. Cada una busca un tipo de error y dice **qué archivo y qué componente** lo tiene. Si alguna falla, el comando termina con error y la PR no pasa.

Un check puede dar **problemas** (hacen fallar) y **avisos** (se cuentan pero no hacen fallar). Hoy el único aviso es la pantalla `antes`, que está congelada a propósito como ejemplo de lo que sale mal sin reglas (`scripts/checks/excepciones.json`).

| # | Check | En una frase |
|---|---|---|
| 1 | `raw-values` | Nadie escribe a mano un color, una medida o una clase que no salga de un token |
| 2 | `prop-map` | Las props se llaman como dice `docs/prop-map.md` |
| 3 | `contracts` | Cada componente tiene su ficha técnica y el código la cumple |
| 4 | `accesibilidad` | Contraste, teclado y lector de pantalla, componente a componente y pantalla a pantalla |
| 5 | `drift` | Figma y el código dicen lo mismo |

## 1. raw-values · valores escritos a mano

- **En `src/components` y `src/App.tsx`:** busca colores hexadecimales (`#fff`), medidas en píxeles entre corchetes (`w-[80px]`), colores de la paleta de Tailwind (`bg-blue-700`, `text-white`) y `size=` o `stroke=` en los iconos.
- **En `src/components`:** además, toda clase de aspecto tiene que salir de un token **del propio componente** (`bg-button-background-brand`). Se permiten las de colocación sin valor (`flex`, `relative`…).
- **En `src/screens`:** un componente del DS no puede llevar el aspecto pisado, como `<Button className="bg-red-500">` o `style={{…}}`. Sí se permiten márgenes, anchos y colocación.

## 2. prop-map · nombres de props

Lee la columna **Prohibido** de `docs/prop-map.md` y busca esos nombres en las props, los atributos JSX y los valores de variantes de `src/components`. No cuenta `type`, `name` ni `title`, que son atributos de HTML.

## 3. contracts · cada componente, con su contrato

Para cada componente comprueba que su `contracts/*.json`:

- cumple `contracts/contract.schema.json`: campos obligatorios, ninguno que el esquema no tenga y solo los valores que acepta (por ejemplo, `general` o `specific` en `usage`);
- coincide con el código: cada prop no heredado existe, con los mismos valores y el mismo valor por defecto;
- usa solo tokens que existen en `tokens/tokens.json`;

y que el componente está exportado en `src/components/index.ts` y tiene su test de lógica.

## 4. accesibilidad

- Ejecuta `npm run contrast` con las reglas de `tokens/contrast-pairs.json` y reescribe `docs/contraste.md`. Si un componente usa un color que no pasa, falla ese componente.
- Compila Storybook, abre **cada historia** de cada componente y de cada pantalla de `src/screens` en un navegador real, ejecuta su prueba de teclado y pasa el complemento de accesibilidad (axe).
- Cada componente y cada pantalla necesitan su historia; **una pantalla sin historia en Storybook falla**. Las historias de pantallas viven en `src/stories/screens/`.

## 5. drift · Figma sin diferencias

- **Tokens:** cada token que debe ser variable de Figma tiene su variable en `figma/variables.json`, y no sobra ninguna. En una PR (con `CHECKS_BASE`), si `tokens/tokens.json` cambia y `figma/variables.json` no, falla.
- **Componentes:** compara lo que guardó `components-to-figma` en `figma/components.json` (nombre, tipo, valores, valor por defecto y **orden** de cada propiedad) con `docs/figma-map.md`. Un componente que aún no está en Figma no es un fallo: solo no puede llegar a `stable`.
- Si no coinciden, se actualiza **Figma** (con la skill `components-to-figma`), no el código.

## El estado de cada componente

Con el resultado de los checks se calcula el estado (ADR-004): `draft` si falla algún criterio, `beta` si cumple los 5, `stable` si además está en Figma y alineado, y `deprecated` si su contrato lo marca. `prop-map` hace fallar la PR pero no es uno de los 5 criterios del ADR. El resultado se ve en la página **Datos / Estado de componentes** de Storybook.

## Los datos de las páginas de Datos de Storybook

`npm run checks` también guarda en `metrics/metrics.json`, con un punto por fecha (si se ejecuta varias veces el mismo día, cuenta la última), lo que leen las páginas de **Datos** de Storybook:

| Página | Qué guarda | Cómo se calcula |
|---|---|---|
| **Salud del DS** | Una nota sobre 10 por área, los fallos de cada check, los hallazgos de la auditoría y los tokens de la marca | Cada nota es un porcentaje de lo que se cumple, **nunca el número de componentes**. Los hallazgos usan el criterio de `docs/audit.md` (sección 3). Los tokens de la marca son los de `primitive.color.brand` con un color escrito (el objetivo es 1) |
| **Accesibilidad** | Qué regla cumple cada componente | Las 4 reglas de `docs/accesibilidad.md`. Las violaciones de axe se reparten así: contraste, teclado, nombre accesible, y todo lo demás (encabezados, texto alternativo, roles) es lectura con lector de pantalla |
| **Figma** | Alineado, desfasado o sin pasar, y las propiedades que difieren | Lo mismo que el check `drift` |
| **Preparación para IA** | Si un agente puede leer el DS y si lo usa bien | Leer: `AGENTS.md`, contratos, prop map y skills existen y están al día. Usar bien: sale de `evals/resultados.json` |

Cada número en pantalla lleva debajo su explicación.

### Cómo se mantiene el histórico

El workflow `.github/workflows/metricas.yml` se ejecuta **cada lunes** (y a mano, desde la pestaña Actions): ejecuta `npm run checks` y abre una PR con las métricas nuevas. Una persona la revisa y la fusiona, como cualquier otra. Para que pueda abrir PR, en GitHub hay que activar **Settings → Actions → General → Workflow permissions → «Allow GitHub Actions to create and approve pull requests»**. Esas PR no lanzan el workflow `checks.yml`, porque las abre un workflow; por eso `metricas.yml` ya ejecuta los checks.
