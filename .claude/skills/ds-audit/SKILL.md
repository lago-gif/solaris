---
name: ds-audit
description: Audita cómo se usa el design system en el repo (src/screens y src/components) y escribe docs/auditoria.md con notas de la A a la F, el porcentaje de uso del DS por pantalla, la lista de hallazgos y una lista de fricción, más un resumen en metrics/metrics.json. Mira el uso de cada componente, lo hecho a mano frente a lo hecho con el DS, las imitaciones y los estilos pisados, los tokens fantasma y las reglas de uso que los checks no comprueban. Úsala cuando haya pantallas nuevas o cambios grandes, antes de una revisión del DS, y cuando alguien pida "auditar el uso del design system". No arregla nada: solo informa.
---

# ds-audit

## Alcance

Mide **cómo se usa** el design system, no si cada pieza está bien hecha por dentro (eso lo hacen `npm run checks` y `ds-a11y-checker`). Busca lo que **pasa los checks pero aun así es un problema**: un componente que nadie usa, una pantalla hecha casi a mano, un `button` con estilos propios, un token que no existe, una regla de uso que se salta.

| # | Categoría | Qué mira | Nota |
|---|---|---|---|
| 1 | **Uso de componentes** | Dónde aparece cada componente y cuántas veces; cuáles no se usan | Uso de componentes |
| 2 | **Uso por pantalla** | Qué porcentaje de cada pantalla está hecho con el DS y qué a mano | Componentes frente a HTML hecho a mano |
| 3 | **Imitaciones** | HTML o clases que repiten un componente existente; componentes con estilos pisados | Componentes frente a HTML hecho a mano y Duplicados |
| 4 | **Tokens fantasma** | Clases que apuntan a un token que no existe | Tokens |
| 5 | **Reglas de uso** | Lo que pasa los checks pero rompe `neverUseFor`, `guidelines`, `content` o `tokens/README.md` | Reglas de uso |

- **No arregla nada.** No toca código, contratos, tokens ni documentación del DS. Solo escribe `docs/auditoria.md` y el resumen en `metrics/metrics.json`. Cada hallazgo dice **cómo se arreglaría** y lo arregla otra persona (o otra tarea).
- **Solo cuenta lo que ha comprobado.** Ningún hallazgo sale sin haber abierto el archivo y visto la línea (paso 6).
- **`src/screens/antes.tsx` está congelada** a propósito (es la pantalla «antes», llena de fallos). Se audita igual, pero sus hallazgos se marcan como `(pantalla congelada)` y **no** se proponen cambios en ella: se informa de ellos y ya.
- **No decide por una persona**: un token nuevo, un componente nuevo o un cambio de contrato se **proponen** como «arreglo» (tipo `falta un componente`, `falta documentación`…), nunca se hacen aquí (ver `AGENTS.md`, «Permisos»).
- **No sustituye a los checks.** Lo que ya falla en `npm run checks` aparece, pero no es el foco: el foco es lo que los checks no ven.

## Archivos que lee

- `src/screens/*.tsx`: las pantallas, que son lo que se audita.
- `src/components/*.tsx`: los componentes (también se audita su interior: los componentes que usan a otros, o que copian a otros).
- `docs/relaciones.json`: quién usa a quién y cuántas veces, **generado por `npm run checks`**. Es el punto de partida del paso 1, pero **nunca la prueba** (paso 6).
- `contracts/*.json`: `usage` (`scope` y `where`), `purpose`, `neverUseFor`, `guidelines` (`do`, `dont`, `combinations`), `content` (`rules`, `examples`), `props`, `composedOf`, `exceptions`.
- `tokens/tokens.json`: la lista de tokens que existen.
- `tokens/README.md`: sobre todo la sección «6. Reglas de uso».
- `docs/prop-map.md`: nombres correctos y prohibidos.
- `docs/auditoria.md`: la auditoría anterior, si existe, para compararla.
- `metrics/metrics.json`: para añadir el resumen y leer el anterior.
- `scripts/checks/lib.mjs` y `scripts/checks/raw-values.mjs`: **recetas, no dependencias.** `componentes()`, `pantallas()`, `arbol()` (lee un archivo como árbol de TypeScript), `mapaDeClases()` (clase → ruta de token) y `clasesDeAspecto` sirven para contar sin leer a ojo. Si un resultado de un script no cuadra con el código, **manda el código**.
- `docs/checks.md`: lo que ya revisan los 5 checks, para no repetirlo como hallazgo nuevo.

## Pasos

### 0. Preparar

1. Ejecuta `npm run checks` **antes** de nada (con `-- --check` no sirve: hay que regenerar). Así `docs/relaciones.json` está al día y sabes qué avisos ya hay.
2. Si `docs/auditoria.md` existe, léelo y guarda su resumen (notas, número de hallazgos por gravedad y lista de hallazgos): es la auditoría anterior del paso 8.
3. Anota la **fecha de hoy** (`YYYY-MM-DD`). Es la de `docs/auditoria.md` y la del histórico de `metrics.json`.
4. Haz la lista de componentes (`contracts/*.json`, sin `contract.schema.json`) y la de pantallas (`src/screens/*.tsx`).

### 1. Uso: dónde aparece cada componente

1. Para cada componente saca de `docs/relaciones.json` `apariciones` (`enComponentes`, `enPantallas`, `enHistorias`) y `usadoPor` (`componentes` y `pantallas`).
2. **Cuenta también los anidados.** Un `Button` dentro de un `Dialog` o de un `Toast` cuenta como uso de `Button`, aunque ninguna pantalla lo escriba. Distingue, para cada componente:
   - **uso directo en pantallas** (`enPantallas`);
   - **uso anidado** (`enComponentes`: lo usan otros componentes);
   - **solo en historias** (`enHistorias`, sin ningún uso real).
3. Un componente está **sin usar** si no aparece ni en pantallas ni dentro de otro componente.
4. Para cada componente sin usar, abre su contrato y mira **`usage`**:
   - `scope: "specific"` (con su `where`): **puede ser correcto**; la pieza es para un sitio concreto y puede que todavía no haya pantalla. Es `info`; comprueba que `where` dice dónde se usará.
   - `scope: "general"`: **es un problema**. Una pieza de uso general que nadie usa, o la pantalla no la necesita o se está imitando a mano (mira el paso 3 con ese componente). Es `aviso`; sube a `crítico` si además hay una imitación suya a mano.
   - Sin `usage` o sin `scope`: es `aviso` de `falta documentación` (el contrato no dice para qué sitios sirve).
5. Un componente que **solo** se usa dentro de otro (no en pantallas) puede ser correcto: no es hallazgo salvo que su contrato diga `general` y ninguna pantalla lo necesite; en ese caso `info`.

### 2. Uso por pantalla: DS frente a hecho a mano

Para cada pantalla de `src/screens`:

1. Lee su JSX (con `arbol()` o a mano) y lista **todos los elementos con significado de interfaz**. Cuenta uno por cada:
   - **Componente del DS**: una etiqueta que es un componente de `@/components` (`<Button>`, `<Card>`…).
   - **Elemento hecho a mano**: una etiqueta HTML que pinta algo con aspecto propio o que repite una función de un componente: `button`, `input`, `textarea`, `select`, `dialog`, `label` con estilo, y los `div`/`span`/`p`/`h1…h6`/`img`/`ul`/`li` **que llevan clases de aspecto** (color, tamaño de texto, borde, radio, sombra, relleno visual), es decir, `clasesDeAspecto`.
2. **No cuentan** (ni a favor ni en contra): contenedores solo de estructura (un `div` con `flex`, `grid`, `gap`, `w-full`, `space-*`, `p-*` de separación, `main`, `section` sin aspecto), fragmentos (`<>`), iconos de Tabler (`@tabler/icons-react`: son del DS), y texto suelto.
3. **Porcentaje de uso del DS** = `componentes del DS ÷ (componentes del DS + elementos hechos a mano) × 100`, **con un decimal**. Si el total es 0, «—» (no hay nada que medir).
4. Guarda, por pantalla: el total, los del DS, los hechos a mano, el porcentaje y **la lista de elementos a mano con su línea** (la usarán los pasos 3 y 5).
5. **Cada elemento hecho a mano** que repite lo que hace un componente existente se cuenta además como imitación en el paso 3; el resto (títulos, párrafos con clases propias) son `info` de tipo `falta un componente` solo si se repiten 3 veces o más (un patrón), si no no son hallazgo.

### 3. Imitaciones y estilos pisados

Dos cosas distintas:

**A. Imitación (se hace a mano lo que ya existe).** Busca en `src/screens` **y** en `src/components` (un componente que copia a otro es duplicado):

| Qué busca | Ejemplo | Componente que debería ser |
|---|---|---|
| `button`, `a` con aspecto de botón (relleno, borde, radio) | `<button className="px-4 py-2 rounded bg-…">` | `Button` |
| `input`, `textarea`, `select` con borde y estilo propio | `<input className="border …">` | `Input`, `Textarea` |
| `dialog` o un `div` con `role="dialog"`, fondo oscuro y caja centrada | modal casero | `Dialog` |
| Etiqueta pequeña con fondo suave y texto (estado) | `<span className="bg-… rounded-full text-xs">` | `Badge` |
| Caja con borde, sombra y radio con título | `<div className="border rounded shadow">` | `Card` |
| Aviso temporal con icono y botón de cerrar | alert copiado | `Toast` |
| Interruptor casero (`div` clicable con círculo que se mueve) | | `Switch` |
| Cualquier componente no existente (avatar, burbuja de chat…) con estilo repetido | | **falta un componente** |

Para saber qué copia qué, apóyate en el `purpose` y el `neverUseFor` de cada contrato: el `neverUseFor` ya dice «para esto, usa X». Un hallazgo de imitación se escribe con **el componente existente que debería usarse** y, si no hay ninguno, `falta un componente` (se propone, no se crea).

**B. Estilos pisados (se usa el componente pero se le cambia el aspecto).** Busca, en pantallas y componentes, usos del DS con `className`, `style` o `sx`:

- `<Button className="bg-red-500">`, `<Badge className="text-…">`, `<Card style={{…}}>`.
- **Permitido**: clases de **disposición** (`mt-4`, `w-full`, `flex-1`, `self-end`, `col-span-2`): colocan el componente, no cambian su aspecto.
- **Pisado**: color, fondo, borde, radio, sombra, tamaño de texto, relleno interno, fuente. Es siempre un hallazgo.
- Gravedad: `crítico` si pisa un color de estado de salud (rojo/verde/ámbar de `danger`, `success`, `warning`) o quita el foco; `aviso` en el resto.
- Un `className` en el campo de un `Input`/`Textarea` en vez de en su contenedor es un error típico de `AGENTS.md`: `aviso`.
- El arreglo suele ser **una variante o una prop que ya existe** (`variant="danger"`); si no existe, `falta un componente` o `API confusa` (paso 7).

### 4. Tokens fantasma

1. Saca la lista de tokens de `tokens/tokens.json` (y, para cada clase de aspecto, su ruta con `mapaDeClases()`).
2. Revisa **todas las clases de aspecto** de `src/screens` y `src/components`: color (`text-…`, `bg-…`, `border-…`), tamaño de texto, radio, sombra, espaciado y tamaño de icono. Cada una debe salir de un token.
3. **Fantasma** = una clase con **forma de token** (`text-text-brand-stronger`, `bg-background-acent`, `rounded-card`) que **no existe** en `tokens/` (nombre mal escrito, un token que se borró, o uno inventado). Un fantasma es peor que un valor suelto: no falla al compilar, simplemente **no pinta nada**.
4. Distingue de los **valores sueltos** (`bg-gray-200`, `text-xl`, `w-[80%]`): esos ya los marca `raw-values`. Aquí solo se cuentan si su **vecino** es un token fantasma; los demás se mencionan en una línea («ya los marca el check 1») sin duplicarlos como hallazgos.
5. Gravedad: `crítico` si el fantasma está en un color, un texto o un estado (no se ve, o se ve sin el estilo); `aviso` en el resto.
6. Arreglo: el token que existe y significa lo mismo (`color.text.neutral.subtle`…); si ninguno sirve, **proponer** un token nuevo (lo aprueba una persona).
7. Comprueba también al revés: **tokens de un componente que ningún componente usa** (`tokens` del contrato que no aparecen en su código) como `info`.

### 5. Reglas de uso que los checks no ven

Lee, de cada contrato, `neverUseFor`, `guidelines.do`, `guidelines.dont`, `guidelines.combinations`, `content.rules` y `content.examples`, y de `tokens/README.md` la sección «Reglas de uso». Revisa cada pantalla y cada componente contra ellas. Ejemplos de lo que se busca (la lista de verdad son los contratos, no esta tabla):

| Origen | Qué se salta |
|---|---|
| `neverUseFor` de `Badge` | Un `Badge` para una confirmación o una pregunta (es de `Dialog`/`Toast`) |
| `guidelines.dont` de `Button` | `ghost` en un botón que borra datos (es `danger`); dos botones primarios juntos; un botón de envío sin `type="submit"` |
| `content.rules` | Un botón con «Aceptar» o «Ok» en vez de un verbo claro; un `Toast` sin texto; un `Badge` solo con color o icono |
| `guidelines.combinations` | Una combinación de variantes que el contrato desaconseja |
| `tokens/README.md` «un significado, un token» | Dos tokens distintos para lo mismo en una pantalla |
| `tokens/README.md` «el texto secundario nunca para el texto principal» | `text-neutral-subtle` en un texto que hay que leer sí o sí |
| `tokens/README.md` «`inverted` solo sobre fondos fuertes» | `text-inverted` sobre un fondo claro |
| `tokens/README.md` «la sombra sube con lo que flota» | Una sombra `lg` en una tarjeta |
| `tokens/README.md` «un componente usa solo sus tokens» | Un componente que usa el token de otro componente |
| `AGENTS.md` «salud» | Un estado de salud solo con color; una pieza del agente de IA sin aviso de que es una IA; grabar, guardar o compartir sin mostrarlo o confirmarlo |
| `AGENTS.md` «errores típicos» | `iconStart={<IconPlus />}` en vez de `iconStart={IconPlus}`; un tamaño que el componente no tiene |

- Cada hallazgo **cita la regla** (el archivo y la línea o el campo del contrato que la contiene: `contracts/button.json › guidelines.dont[2]`).
- Gravedad: `crítico` si afecta a **salud, a datos que se borran, guardan o comparten, o al aviso de IA**; `aviso` si rompe un `dont`/`neverUseFor`/regla de token; `info` si es una recomendación (`do` que no se cumple, `combinations`).
- Si una regla **no se puede comprobar** leyendo el código (depende de cómo lo use la persona), no la inventes como hallazgo: apúntala en «No comprobable» al final de la lista.

### 6. Comprobar cada hallazgo (obligatorio, antes del informe)

Para **cada** hallazgo, antes de ponerlo en el informe:

1. **Abre el archivo** en la línea indicada (Read con rango) y confirma que lo que dices está ahí. Anota la línea **real** (puede haber cambiado).
2. **Si `relaciones.json` dice que algo no se usa**, búscalo en el código con `grep` del nombre (`<Switch`, `Switch }`, etc.) en `src/screens` y `src/components`, **incluidos los alias de importación y los usos en un `map`**. Si aparece, no es un hallazgo.
3. **Si dice que algo sí se usa**, abre el archivo y comprueba que es el componente del DS y no una variable local con el mismo nombre.
4. **Imitaciones**: abre la línea y comprueba que realmente repite al componente (mira sus estilos y su función), no que solo se le parezca. Un `button` sin aspecto propio dentro de un componente del DS (por ejemplo, el de un `Switch`) es una pieza interna, no una imitación.
5. **Tokens fantasma**: vuelve a buscar el nombre en `tokens/tokens.json` y en el CSS generado de `src/styles/` antes de dar un fantasma por cierto.
6. **Reglas de uso**: relee la regla del contrato tal cual y comprueba que el caso entra en ella, no solo que se parece.
7. Si el hallazgo **no se sostiene**, se **descarta** y se cuenta en «Descartados al comprobar» (con el motivo). Esa cifra va al informe: demuestra que se ha comprobado.
8. Un hallazgo que no se puede comprobar abriendo el código no se pone.

### 7. Cada hallazgo: formato, gravedad y tipo de fricción

Cada hallazgo tiene, **todos**:

| Campo | Contenido |
|---|---|
| **Id** | `A-01`, `A-02`… (por orden de gravedad) |
| **Categoría** | Una de las 5 de «Alcance» |
| **Archivo y línea** | `src/screens/antes.tsx:42` (la línea **real**, paso 6) |
| **Componente** | El componente del DS al que se refiere (o «—» si es un token o una pieza que no existe) |
| **Gravedad** | `crítico`, `aviso` o `info` (ver abajo) |
| **Qué pasa** | Una frase, sin jerga |
| **Cómo se arreglaría** | Una frase con la solución concreta (la prop, la variante o el token). **No se hace** |
| **Tipo de fricción** | `falta documentación`, `API confusa` o `falta un componente` (ver abajo) |

**Gravedad:**

- **`crítico`**: puede **dañar a la persona usuaria o a sus datos**, o rompe una regla de salud o de accesibilidad: un estado de salud solo con color, un botón de borrar que no es `danger`, grabar o compartir sin confirmar, falta el aviso de que habla una IA, un token fantasma en un texto o un estado que lo deja sin estilo.
- **`aviso`**: rompe una regla del DS sin dañar a nadie: una imitación, un estilo pisado, un valor suelto que sustituye a un token, un componente `general` sin usar, un `dont` o un `neverUseFor` saltados.
- **`info`**: una mejora o algo que puede ser correcto: un componente `specific` sin usar, un patrón repetido a mano, una combinación poco recomendable.

**Tipo de fricción** (para la lista del paso 9; es **qué falla en el DS**, no en la pantalla). Se elige por **la causa**, preguntando «¿por qué la persona lo hizo a mano o lo hizo mal?»:

- **`falta documentación`**: el componente o la regla **existía y servía**, pero el contrato, el `neverUseFor` o el `guidelines` no lo dicen, o lo dicen sin ejemplo (la persona no podía saberlo). Arreglo: más texto en el contrato o en `tokens/README.md`.
- **`API confusa`**: el componente existe y está documentado, pero **su forma de usarlo lleva al error**: un nombre de prop que no se entiende, una prop que falta para un caso normal (por eso se pisó el estilo), un valor por defecto que no es el esperado. Arreglo: cambiar o añadir una prop o variante (lo decide una persona).
- **`falta un componente`**: **no hay nada** en el DS para esa función (una burbuja de chat, un avatar, un aviso). Arreglo: proponer un componente nuevo (`ds-component-creator`).

### 8. Notas de la A a la F

Una nota por categoría y una global, **calculadas con la misma regla cada vez** para que se puedan comparar. Son 5 notas: **Uso de componentes**, **Componentes frente a HTML hecho a mano**, **Tokens**, **Reglas de uso** y **Duplicados**.

**Puntuación de cada categoría (de 0 a 100):**

| Nota | Uso de componentes | Componentes frente a HTML a mano | Tokens | Reglas de uso | Duplicados |
|---|---|---|---|---|---|
| **Qué mide** | % de componentes **usados** (en pantallas o dentro de otros) | **% medio** de uso del DS en las pantallas (paso 2) | % de clases de aspecto que **existen** como token | % de reglas de uso **cumplidas** entre las revisadas | % de patrones **sin** imitación (cada imitación a mano o componente copiado resta) |
| **Base** | componentes con contrato | elementos contados en el paso 2 | clases de aspecto revisadas en el paso 4 | reglas revisadas en el paso 5 | funciones del DS (componentes) |

Después, **resta por gravedad** de los hallazgos de esa categoría: **−10 por `crítico`, −4 por `aviso`, −1 por `info`**, con un mínimo de 0. (Así un solo crítico baja una nota de 100 a 90 y no se puede esconder detrás de un buen porcentaje.)

**Letra:**

| Puntos | Nota |
|---|---|
| 90–100 | **A** |
| 80–89 | **B** |
| 70–79 | **C** |
| 60–69 | **D** |
| 40–59 | **E** |
| 0–39 | **F** |

- **Nota global:** la **media** de las 5 notas de puntos, convertida con la misma tabla. **Tope:** si hay **algún `crítico`**, la global no puede pasar de **C**.
- Si una categoría **no se puede medir** (por ejemplo, no hay pantallas), pon «—» y deja fuera de la media; **dilo**, no pongas una A.
- **Escribe en el informe los puntos y la cuenta** (`80 % − 2 avisos × 4 = 72 → C`) para que cualquiera pueda repetirla.
- Las notas cuentan **todo lo que se audita, también `antes.tsx`**, pero el informe muestra además **«sin pantallas congeladas»**: la misma nota sin `antes.tsx`, porque `antes.tsx` está hecha mal a propósito y esconde el estado real del DS.

### 9. Escribir el informe y comparar con el anterior

Escribe `docs/auditoria.md` (sobrescribe el anterior; el histórico queda en git y en `metrics.json`) con **este orden**:

1. **Título y fecha.** `# Auditoría del uso del design system` y `Fecha: YYYY-MM-DD`, y qué se ha auditado (número de componentes y pantallas, y el commit).
2. **Resumen.** Las 5 notas y la global en una tabla (letra y puntos), con la cuenta; y la línea «sin pantallas congeladas». Tres frases sin jerga: qué está bien, qué es lo más grave, y qué haría primero.
3. **Comparación con la auditoría anterior.** Si `docs/auditoria.md` existía: tabla con **antes → ahora** de cada nota y de los hallazgos por gravedad, y tres listas: **resueltos**, **nuevos** y **siguen** (por id y descripción, comparando por archivo + regla, no solo por id, que cambia). Si no hay anterior: «Primera auditoría: no hay con qué comparar».
4. **Uso de componentes.** Tabla por componente: usos en pantallas, usos anidados (dentro de qué componentes), usos solo en historias, `usage.scope` y veredicto (`usado`, `sin usar · specific · correcto`, `sin usar · general · problema`).
5. **Uso por pantalla.** Tabla por pantalla: elementos del DS, hechos a mano, **% de uso**, y su mejor y peor elemento; y debajo, la lista de elementos a mano con su línea.
6. **Resumen por componente.** Tabla: componente · críticos · avisos · info · total, ordenada por total. Una fila `Sin componente` para tokens y piezas que no existen.
7. **Lista de hallazgos.** Todos, con los 8 campos del paso 7, ordenados por gravedad (`crítico`, `aviso`, `info`) y, dentro, por archivo y línea. Los de una pantalla congelada, con `(pantalla congelada)`.
8. **Lista de fricción.** Los **componentes ordenados por número de hallazgos** (de más a menos), y para cada uno sus hallazgos agrupados por tipo (`falta documentación`, `API confusa`, `falta un componente`) con el arreglo en una línea. Termina con un **recuento por tipo** y una frase con **qué tipo domina**: si manda `falta documentación`, el DS necesita contratos más claros; si manda `API confusa`, necesita mejores props; si manda `falta un componente`, necesita piezas nuevas.
9. **Descartados al comprobar** (paso 6) y **No comprobable** (paso 5), cada uno con su motivo.
10. **Cómo se ha calculado**: un enlace a esta skill y la receta de las notas (por si alguien la repite).

Todo en **español claro**, sin jerga: «un botón hecho a mano que se parece a `Button`», no «divergencia de implementación».

### 10. Resumen en `metrics/metrics.json`

1. Añade (o sustituye) la clave **`auditoria`** y **no toques las demás**. `npm run checks` conserva esta clave al reescribir el archivo.
2. Forma, con el mismo patrón `latest` + `history` por fecha que usan `salud`, `accesibilidad`, `figma` e `ia`. Lleva **todo lo que lee la página `Datos/Uso` de Storybook**, así que no la recortes:

```json
"auditoria": {
  "latest": {
    "fecha": "2026-12-19",
    "global": { "puntos": 58.8, "nota": "E" },
    "categorias": {
      "usoDeComponentes": { "puntos": 34, "nota": "F", "cuenta": "4 de 8 componentes se usan (50 %) − 4 avisos × 4" },
      "componentesFrenteAHtml": { "puntos": 34, "nota": "F", "cuenta": "…" },
      "tokens": { "puntos": 89, "nota": "B", "cuenta": "…" },
      "reglasDeUso": { "puntos": 37, "nota": "F", "cuenta": "…" },
      "duplicados": { "puntos": 100, "nota": "A", "cuenta": "…" }
    },
    "hallazgos": { "critico": 2, "aviso": 10, "info": 1, "total": 13, "descartados": 16 },
    "usoPorPantalla": { "antes": { "conDS": 6, "aMano": 7, "total": 13, "porcentaje": 46.2, "congelada": true } },
    "usoDeComponentes": { "Button": { "pantallas": { "antes": 3 }, "anidadoEn": { "Dialog": 1, "Toast": 1 }, "historias": 31, "scope": "general", "veredicto": "usado" } },
    "porComponente": { "Button": { "critico": 1, "aviso": 1, "info": 0 }, "Sin componente": { "critico": 0, "aviso": 3, "info": 0 } },
    "friccion": {
      "porTipo": { "falta documentación": 5, "API confusa": 2, "falta un componente": 6 },
      "componentes": [ { "componente": "Sin componente", "critico": 0, "aviso": 3, "info": 0, "total": 3, "hallazgos": ["A-03", "A-04", "A-05"] } ]
    },
    "lista": [ { "id": "A-01", "gravedad": "critico", "archivo": "src/screens/antes.tsx", "linea": 63, "componente": "Button", "que": "…", "arreglo": "…", "tipo": "API confusa", "congelada": true } ]
  },
  "history": [ { "fecha": "2026-12-19", "global": 58.8, "hallazgos": 13 } ]
}
```

- `veredicto` de un componente: `usado`, `sin usar · specific · puede ser correcto` o `sin usar · general · problema`.
- `componente` de un hallazgo es `null` si es una pieza que no existe; en `porComponente` y en `friccion` sale como `Sin componente`.
- `friccion.componentes` va **ordenada** (total, luego críticos, luego nombre) y `tipo` es uno de `falta documentación`, `API confusa` o `falta un componente`.
3. En `history`, **una entrada por fecha**: si hoy ya hay una, se sustituye, no se duplica. Se conservan las anteriores.
4. Comprueba que el archivo sigue siendo JSON válido (`node -e "JSON.parse(require('fs').readFileSync('metrics/metrics.json','utf8'))"`) y que las demás claves (`generado`, `componentes`, `salud`, `accesibilidad`, `figma`, `ia`) están **igual** que antes.

### 11. Cierre

1. Ejecuta `npm run checks -- --check`, `npm run lint` y `npm run build`: la auditoría **no debe haber cambiado nada más** que `docs/auditoria.md` y `metrics/metrics.json`. Si `git status` muestra otro archivo cambiado, **revierte** ese cambio: esta skill no arregla nada.
2. Resume a la persona, sin jerga: la nota global, los 3 hallazgos más graves, el tipo de fricción que domina y qué cambió desde la anterior. **No arregles nada aunque sea fácil**: pregunta qué quiere hacer.

## Resultado

- **`docs/auditoria.md`** con fecha, notas de la A a la F por categoría y la global, la comparación con la anterior, el uso por componente y por pantalla (con su porcentaje), el resumen por componente, la lista de hallazgos (archivo, línea, gravedad y arreglo) y la lista de fricción.
- **`metrics/metrics.json`** con la clave `auditoria` (`latest` + `history`).
- **Ningún otro archivo cambiado.**

## Checklist

Antes de terminar, comprueba y cuenta en el resultado:

- [ ] `npm run checks` se ejecutó **antes** (relaciones al día) y la fecha del informe es la de hoy.
- [ ] Se leyeron `src/screens`, `src/components`, `docs/relaciones.json`, `contracts/`, `tokens/`, `docs/prop-map.md`, y `neverUseFor`, `guidelines` y `content` de **cada** contrato, y `tokens/README.md`.
- [ ] Cada componente tiene su recuento de usos (directos, anidados y solo en historias), y los **sin usar** se juzgaron por el `usage` de su contrato (`specific` puede ser correcto, `general` es un problema).
- [ ] Cada pantalla tiene su porcentaje de uso del DS con la **cuenta** (DS ÷ DS + a mano), y la lista de lo hecho a mano con su línea.
- [ ] Imitaciones y estilos pisados buscados **en pantallas y en componentes**; solo cuentan las clases de aspecto, no las de disposición.
- [ ] Los tokens fantasma se comprobaron buscando el nombre en `tokens/` y en `src/styles/`.
- [ ] Cada regla de uso citada lleva su origen (archivo y campo).
- [ ] **Cada hallazgo se comprobó abriendo el archivo**; lo que `relaciones.json` decía que no se usa se buscó en el código; los descartados están contados con motivo.
- [ ] Cada hallazgo tiene: id, categoría, archivo y línea reales, componente, gravedad, qué pasa, cómo se arreglaría y tipo de fricción.
- [ ] Hay una nota de la A a la F por **cada una de las 5 categorías** y una global, con la cuenta escrita, y la global respeta el tope de C si hay algún crítico.
- [ ] El resumen por componente suma lo mismo que la lista de hallazgos.
- [ ] La lista de fricción ordena los componentes por número de hallazgos y cada hallazgo lleva su tipo.
- [ ] Se comparó con la auditoría anterior (o se dijo que es la primera).
- [ ] El resumen está en `metrics/metrics.json` bajo `auditoria` y el resto del archivo no cambió.
- [ ] **No se cambió ningún archivo salvo `docs/auditoria.md` y `metrics/metrics.json`.** Nada arreglado.
- [ ] `src/screens/antes.tsx` no se tocó.
