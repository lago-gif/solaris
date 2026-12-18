# ADR-001 · Alcance y principios

| | |
|---|---|
| **Estado** | Aceptado |
| **Fecha** | 15 de noviembre de 2026 |
| **Autor** | lago-gif |
| **Decide** | lago-gif |

## Estado

**Aceptado** el 15 de noviembre de 2026, una vez comprobado que los cinco principios se pueden verificar revisando el código o mirándolo en Storybook (ver "Cómo se comprobará cada principio").

Esta decisión se aplica a todo el trabajo nuevo en solaris-ds. Para cambiarla, se escribe un ADR nuevo que la sustituya; este archivo no se edita para cambiar lo decidido.

> **Sustituido en parte (22 de noviembre de 2026):** el [ADR-002](./002-api.md) sustituye la prop `tone` (todo es `variant`), la prop `error` de los campos (ahora `invalid` + `errorMessage`) y el principio 3. El resto de este ADR sigue vigente.

> **Corrección puntual (15 de noviembre de 2026):** al crear `tokens/tokens.json`, se actualiza este ADR para nombrarlo como la fuente de los tokens, en lugar de `@theme` (`src/index.css`). Es una excepción a la regla anterior, aprobada por lago-gif, porque no cambia ninguna decisión: solo dice dónde viven los tokens. Cualquier otro cambio requiere un ADR nuevo.

> **Corrección puntual (18 de diciembre de 2026):** la tabla «Cómo se comprobará cada principio» gana una columna, «Quién lo comprueba hoy», con el check de `scripts/checks/` o el eval de `evals/prompts/` que revisa cada principio, y una lista de lo que todavía no revisa nada. No cambia ninguna decisión: solo enlaza cada principio con su comprobación automática, que se creó después de este ADR.

## Contexto

**solaris-ds** es el design system de **solaris-app**, una app de salud personal:
- **Qué ve cada persona en su portal:** sus recetas y medicación, sus análisis y chequeos, sus citas, consultas grabadas con notas, un agente de IA para hablar de cómo se siente, objetivos de revisiones anuales y un panel de datos y métricas.
- **Cómo está hecho:** web en React con TypeScript, componentes propios sin librerías de componentes, Tailwind CSS para los estilos e iconos de Tabler Icons.
- **Para quién:** personas de cualquier edad y soltura digital, que manejan **datos de salud** y a veces están preocupadas.

La auditoría de `docs/audit.md` muestra que, **sin reglas**, el sistema ya se está fragmentando:

| Hallazgo | Dato | Sección de la auditoría |
|---|---|---|
| No hay tokens propios | El bloque `@theme` está vacío. 23 líneas de los componentes y 17 de la pantalla del asistente usan colores de la paleta de Tailwind escritos a mano | 3 y 5.1 |
| El mismo significado tiene valores distintos | El azul de acción es `blue-700` y `blue-600`. El rojo de error es `red-700` y `red-800`. Hay 4 grises distintos para bordes | 3 |
| Aparecen valores nuevos en cada pantalla | La pantalla del asistente añadió `text-xl`, `rounded-2xl`, un icono de 18 px y dos grises que ningún componente usaba | 5.1 |
| Lo que falta se copia | El aviso, el avatar y la burbuja de chat se hicieron a mano copiando estilos de Badge, Card y Button | 5.2 |
| Cada pieza nombra el aspecto a su manera | `variant` (Button), `tone` (Badge), `author` (pantalla). `danger` en Button y Badge, pero `error` en Input | 4 y 5.3 |
| Los iconos no siguen una escala | 6 tamaños (14, 16, 18, 20, 22 y 24 px) y 2 grosores | 3 y 5.1 |

Si cada persona o agente decide estos valores por su cuenta, solaris-app acabará con estilos incoherentes. También será más difícil garantizar la accesibilidad y no se podrá cambiar un color o un tamaño desde un solo sitio.

## Decisión

### Alcance

| Dentro | Fuera (de momento) |
|---|---|
| La web de solaris-app en React y TypeScript | Apps nativas (iOS y Android) |
| Una sola marca | Multi-marca |
| Tema claro | Tema oscuro |
| Componentes en `src/components/`, documentados en Storybook | Emails y documentos impresos |
| Pantallas en `src/screens/` | Librerías de componentes externas (MUI, shadcn/ui, Radix…) |

Ampliar el alcance, por ejemplo con tema oscuro o apps nativas, requiere un ADR nuevo.

### Tokens: dos niveles, y solo se usan los semánticos

Se sigue el modelo de dos niveles que usan la mayoría de design systems y el formato del W3C Design Tokens Community Group:

| Nivel | Qué es | Ejemplo | Quién lo puede usar |
|---|---|---|---|
| **Primitivo** | El valor bruto: la paleta y las escalas de Tailwind, más la escala de marca y la tipografía. Viven en `tokens/tokens.json` (formato DTCG) | `color.gray.700`, `radius.200`, `font-size.sm` | **Solo** la definición de tokens semánticos |
| **Semántico** | El valor con significado, por su uso | `primary`, `danger`, `surface`, `border`, `text-muted` | Componentes y pantallas |

**`tokens/tokens.json` es la única fuente de los tokens.** El bloque `@theme` de `src/index.css` se genera a partir de él para que Tailwind pueda usarlos; no se escriben valores a mano en `@theme`.

Los nombres exactos de los tokens semánticos se fijarán en un ADR posterior.

### Nombres: una convención única

Se usa la convención más extendida en design systems de React:

| Prop | Para qué | Valores |
|---|---|---|
| `variant` | El **estilo visual** de una pieza | Por ejemplo, en Button: `primary`, `secondary`, `ghost`, `danger` |
| `tone` | El **significado** de un estado | `neutral`, `info`, `success`, `warning`, `danger` |
| `size` | El **tamaño** | `sm`, `md`, `lg` (y solo los que existan en cada componente) |

Reglas:
- **`danger`**, nunca `error`, `critical` ni `destructive`, para todo lo que signifique peligro, error o acción irreversible. `error` solo se usa como nombre del **texto** de validación de un campo de formulario (la prop `error` de Input).
- **Los valores de las props van en inglés**; la documentación va en español.
- **Los iconos usan la escala de tamaños** `sm` = 16 px, `md` = 20 px y `lg` = 24 px, con un único grosor de trazo.

### Gobierno

- **Quién aprueba:** lago-gif aprueba cada componente nuevo y cada cambio de token.
- **Cómo se trabaja:** todo cambio entra por una rama con PR, como indica `AGENTS.md`.

### Principios

| # | Principio |
|---|---|
| **1** | **Todo valor visual sale de un token semántico.** Ningún archivo de `src/components/` ni de `src/screens/` contiene colores de la paleta de Tailwind (`blue-700`, `gray-200`…), colores hex (`#1d4ed8`), medidas escritas en píxeles (`13px`) ni valores entre corchetes en las clases (`max-w-[80%]`). Los tamaños de icono también salen de la escala de tokens |
| **2** | **Toda pieza visual de una pantalla es un componente de `src/components/`.** Cada componente tiene su archivo `.stories.tsx`, aparece en Storybook bajo **Componentes** y tiene su fila ✅ en `docs/componentes.md`. Los archivos de `src/screens/` solo usan clases de distribución (`flex`, `grid`, `gap`, `p`, `m`, `w`, `h` con tokens de espaciado) y ninguna de aspecto (`bg-`, `text-` de color o tamaño, `border-` de color, `rounded-`, `shadow-`, `font-`) |
| **3** | **Solo tres props cambian el aspecto de un componente: `variant`, `tone` y `size`.** `tone` solo admite `neutral`, `info`, `success`, `warning` y `danger`. `size` solo admite `sm`, `md` y `lg`. Ninguna prop ni valor se llama `color`, `status`, `kind`, `appearance`, `intent`, `error` (como tono), `critical` ni `destructive` |
| **4** | **Accesibilidad (criterios de WCAG 2.2 AA):** (a) todo elemento interactivo se alcanza y se usa con el teclado (Tab, Enter y Espacio); (b) al recibir el foco muestra un contorno visible; (c) todo campo de formulario tiene una etiqueta visible; (d) el texto tiene un contraste de al menos 4,5:1 con su fondo, y los bordes de campos e iconos con significado, de al menos 3:1 |
| **5** | **Seguridad en salud:** (a) todo `tone` lleva texto, y el componente no se puede usar sin él; (b) toda pantalla con respuestas de IA muestra de forma permanente el aviso de que es una IA y no sustituye al personal sanitario; (c) todo botón que borra datos usa `variant="danger"`; (d) grabar, compartir o borrar datos de salud pide confirmación antes de hacerlo, y mientras se graba hay un indicador visible |

### Cómo se comprobará cada principio

| # | Principio | Cómo se comprueba | Qué mirar | Resultado esperado |
|---|---|---|---|---|
| **1** | Todo valor visual sale de un token | **Revisando el código** | Buscar en `src/components/` y `src/screens/` nombres de la paleta (`red-`, `blue-`, `gray-`…), `#` seguido de un color, un número seguido de `px` (`13px`) y `-[` (valor entre corchetes en una clase). Comprobar que los `size=` de los iconos usan la escala | **0 resultados** |
| **2** | Toda pieza visual es un componente | **Revisando el código** y **mirándolo en Storybook** | Código: cada `X.tsx` de `src/components/` tiene su `X.stories.tsx`, y las pantallas no tienen clases de aspecto. Storybook: el componente aparece en **Componentes**, y la página **Status** lo muestra con ✅ | **0 componentes sin historia, 0 clases de aspecto en pantallas** |
| **3** | Solo `variant`, `tone` y `size` | **Revisando el código** | Los tipos de las props de cada componente: nombres permitidos y valores de `tone` y `size` | **0 props o valores fuera de la lista** |
| **4** | Accesibilidad | **Mirándolo en Storybook** (a, b, d) y **revisando el código** (c) | Storybook: recorrer cada historia solo con el teclado y comprobar el foco; medir con un comprobador de contraste los colores de cada variante y tono. Código: `label` es obligatoria en los campos | **0 elementos sin teclado o sin foco, 0 contrastes por debajo del mínimo, 0 campos sin etiqueta** |
| **5** | Seguridad en salud | **Revisando el código** (a, c) y **mirándolo en Storybook** (b, d) | Código: `children` es obligatorio en los componentes con `tone`, y los botones de borrar usan `variant="danger"`. Storybook: las historias y pantallas con IA muestran el aviso; grabar, compartir y borrar abren una confirmación | **0 excepciones** |

### Quién lo comprueba hoy

Los checks se ejecutan con `npm run checks` y los explica `docs/checks.md`. Los evals están en `evals/prompts/` y sus resultados, en `evals/resultados.md`.

| # | Check de `scripts/checks/` | Eval de `evals/prompts/` | Lo que no revisa ninguno |
|---|---|---|---|
| **1** | **`raw-values`**: hex, medidas en `px`, valores entre corchetes, colores de la paleta y `size=` o `stroke=` en iconos, en `src/components/` y `src/App.tsx`. Además, en `src/components/` toda clase de aspecto sale de un token del propio componente | **01** (puntos 5 y 6), **02** (punto 6) y **03** (punto 2): miden si Claude escribe valores a mano al construir una pantalla | `raw-values` **no mira hex, `px`, corchetes ni colores de la paleta dentro de `src/screens/`**; solo mira los componentes del DS con el aspecto pisado. Hoy solo hay `antes`, que está congelada, pero una pantalla nueva con `bg-blue-700` en un `<div>` no la detectaría |
| **2** | **`contracts`**: cada componente tiene contrato, está exportado en `index.ts` y tiene su test. **`accesibilidad`**: cada componente y cada pantalla tienen su historia de Storybook (sin historia, falla). **`raw-values`**: en `src/screens/`, un componente del DS no puede llevar `className` de aspecto ni `style=`. El estado de `docs/componentes.md` (criterio 2) exige historias de todas las variantes y estados | **01** (puntos 1 y 4), **02** (punto 1) y **03** (punto 1): miden si Claude usa el componente que existe en vez de dibujarlo a mano, y si dice que falta una pieza en vez de inventarla | **Las clases de aspecto en elementos HTML de una pantalla** (`<div className="bg-… rounded-…">`): `raw-values` solo revisa las de los componentes del DS. Tampoco hay un check de que cada pieza visual de una pantalla sea un componente |
| **3** | **`prop-map`**: los nombres prohibidos de `docs/prop-map.md` y los valores de las variantes. **`contracts`**: cada prop del contrato existe en el código con los mismos valores | **04** (punto 4) y **02** (punto 2): miden si Claude usa los nombres del contrato y ninguno prohibido. **01** (punto 3) y **03** (punto 3) también | Nada: está cubierto. Este principio lo sustituyó el [ADR-002](./002-api.md), que cambió `tone` por `variant`; el check sigue `docs/prop-map.md` |
| **4** | **`accesibilidad`**: (a) y (b) con la historia **Teclado** de cada componente y de cada pantalla, que comprueba el foco visible; (d) con `npm run contrast` y las reglas de `tokens/contrast-pairs.json`; y el panel de accesibilidad de Storybook (axe) en todas las historias, que también revisa las etiquetas | **02** (punto 1): mide si Claude pone `label` visible en los campos | (c) **«`label` es obligatoria en los campos»**: `contracts` compara los valores y los valores por defecto de las props, pero **no si una prop es obligatoria u opcional**. Un `Input` con `label` opcional pasaría |
| **5** | **Ninguno de forma directa.** `contracts` solo asegura que las props del código son las del contrato | **03** (puntos 1, 5 y 6): mide (c) el botón de cancelar con `variant="danger"` y (d) la confirmación con `Dialog` antes de cancelar una cita. **02** (punto 5): mide que guardar se confirma con un `Toast` | (a) que `children` sea obligatorio en los componentes con `variant` de estado (mismo hueco que en el principio 4c). (b) **el aviso permanente de que habla una IA**: no lo mide ningún check ni ningún eval. (c) y (d) solo se miden en el encargo de cancelar una cita, no en borrar, compartir ni grabar. **El indicador visible mientras se graba**: nada |

### Lo que falta por comprobar y cómo hacerlo

1. **Obligatorio frente a opcional** (principios 4c y 5a). Ampliar `contracts` para que compare el `required` de cada prop del contrato con si la prop es obligatoria en el tipo del componente (`label: string` frente a `label?: string`). Con eso, `label` en los campos y `children` en Badge y Toast quedan garantizados por el check, no solo por un contrato que nadie contrasta.
2. **Aviso de IA** (principio 5b). Cuando exista el componente o la pantalla del agente, añadir a `accesibilidad` o a un check nuevo la comprobación de que toda pantalla que use el componente de mensaje de IA incluye el aviso permanente; y un eval nuevo («Crea la pantalla del asistente de IA») cuyo punto compruebe que el aviso aparece y no se puede cerrar. Mientras no exista el componente, solo se puede medir con el eval.
3. **Confirmación y grabación** (principios 5c y 5d). Ampliar los evals con un encargo de borrar o compartir datos y otro de grabar una consulta: el primero repite el patrón del 03 (`Dialog` con `danger`), y el segundo comprueba que hay un indicador visible y con texto mientras se graba. Un check no puede saber qué acciones borran datos, así que lo medimos con evals.
4. **Clases de aspecto y valores a mano en pantallas** (principios 1 y 2). Ampliar `raw-values` para que en `src/screens/` busque también hex, `px`, corchetes y colores de la paleta, y clases de aspecto (`bg-`, `rounded-`, `shadow-`, `font-`…) que no sean de un token en cualquier elemento, no solo en los componentes del DS. La pantalla `antes` seguiría como aviso por su excepción.

Cualquier cambio a un check o un eval nuevo lo decide una persona, como dice `AGENTS.md` en «Permisos».

## Consecuencias

### Lo que ganamos

- **Coherencia:** el mismo significado tiene siempre el mismo valor, por ejemplo un único rojo de peligro.
- **Un solo sitio para cambiar:** cambiar un color o un radio se hace en `tokens/tokens.json` y llega a toda la app.
- **Agentes más fiables:** con nombres estándar y tokens con significado, un agente (Claude, Dust…) acierta más sin necesidad de explicaciones.
- **Comprobable:** los cinco principios se pueden revisar en cada PR, y más adelante con evals automáticos.

### Lo que cuesta

- **Más trabajo al empezar:** hay que definir los tokens y migrar los componentes antes de seguir creando pantallas.
- **Pantallas más lentas al principio:** si falta un componente, hay que crearlo con su historia antes de usarlo en la pantalla.
- **Revisión más estricta de las PR:** cada PR se revisa contra los cinco principios.

### Próximos pasos

1. **ADR-002 · Tokens:** definir los tokens semánticos (color, espaciado, radio, tipografía, sombra e iconos) en `tokens/tokens.json`, y generar a partir de él el bloque `@theme` que usa Tailwind.
2. **Migrar los cuatro componentes** (Button, Input, Card y Badge) a los tokens semánticos y unificar los tamaños de icono.
3. **Crear los componentes que faltan** según la auditoría: aviso (Alert), Avatar y mensaje de chat.
4. **Añadir la revisión de accesibilidad automática** en Storybook (el complemento a11y), para comprobar el principio 4.
5. **Referenciar este ADR desde `AGENTS.md`**, para que los agentes lo lean antes de cada tarea.

### Lo que no cambia

- **La rama `antes`** sigue congelada como foto del design system antes de estas reglas.
- **`src/screens/antes.tsx`** no se corrige: se mantiene como ejemplo de lo que este ADR quiere evitar.
