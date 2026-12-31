# ADR-005 · Autorreparación: Claude arregla solo lo que tiene una única respuesta correcta

| | |
|---|---|
| **Estado** | Aceptado |
| **Fecha** | 31 de diciembre de 2026 |
| **Autor** | lago-gif |
| **Decide** | lago-gif |
| **Completa a** | [ADR-001](./001-alcance.md) (las 5 reglas críticas y quién aprueba), [ADR-002](./002-api.md) (los nombres de las props), [ADR-003](./003-fuente-de-verdad.md) (el código manda, Figma refleja) y [ADR-004](./004-estado-de-componentes.md) (el estado se calcula). No sustituye a ninguno. |

## Estado

**Aceptado** el 31 de diciembre de 2026.

Esta decisión se aplica a todo lo que Claude (o cualquier agente) haga cuando falle un check de `npm run checks` y a los hallazgos de `docs/auditoria.md`. Para cambiarla, se escribe un ADR nuevo que la sustituya; este archivo no se edita para cambiar lo decidido.

## Contexto

Los 5 checks de `npm run checks` ya dicen **qué falla y dónde**. Lo que faltaba por escribir es **qué se hace después**: cuándo Claude puede arreglarlo sin preguntar y cuándo tiene que parar.

Sin esa regla pasan dos cosas, las dos malas:

- **Se pregunta por todo.** Una persona revisa cosas que no tienen discusión, como regenerar un archivo o cambiar `bg-gray-200` por el token que vale exactamente lo mismo. Es trabajo sin valor y hace lento el ciclo.
- **Se arregla por intuición.** Un agente al que se le dice «que pasen los checks» puede ponerlos en verde de cualquier manera: inventando un token, cambiando un contrato, bajando un umbral o dando por bueno un color que no cumple el contraste. Es el riesgo que el ADR-004 ya señalaba: lo mismo que escribe el código escribiría el ✅.

Son datos de salud (`AGENTS.md`): un arreglo que nadie ha decidido no es un arreglo, es una decisión escondida.

## Decisión

### 1. La regla de fondo

**Solo se arregla solo lo que tiene una única respuesta correcta que ya está escrita.**

«Ya está escrita» quiere decir que la respuesta sale de un archivo del repositorio que manda sobre el código: `tokens/tokens.json`, `docs/prop-map.md`, un contrato de `contracts/`, un comando que genera un archivo, o el propio código frente a Figma (ADR-003). Si para arreglarlo hay que **elegir** entre dos opciones, **inventar** algo que no existe o **cambiar** una de esas fuentes, no hay una única respuesta y lo decide una persona.

La prueba, antes de tocar nada: *¿puedo señalar el archivo donde ya está la respuesta?* Si no, paro y lo propongo en la PR.

### 2. Lo que Claude repara solo

| # | Qué falla | Qué hace Claude | Dónde está la respuesta | Cuándo deja de ser automático |
|---|---|---|---|---|
| 1 | **Un valor escrito a mano** (check `raw-values`) | Lo cambia por el token que existe con **el mismo valor y el mismo uso** | `tokens/tokens.json` | Si no hay token con ese valor, si hay **más de uno** y hay que elegir, o si el token existe pero para **otro uso** (un gris de fondo no vale para un borde aunque el valor coincida): es un token nuevo o una elección |
| 2 | **Una prop con un nombre prohibido** (check `prop-map`) | La renombra por el nombre **correcto** de `docs/prop-map.md`, en el código, las historias y los tests | `docs/prop-map.md` **y el contrato**, que ya usa el nombre correcto | Si el **contrato** también tiene el nombre prohibido, renombrar es cambiar la API del componente: lo decide una persona (apartado 3) |
| 3 | **Una historia que falta** (checks `contracts` y `accesibilidad`) | La escribe: una por cada variante y estado del contrato, y la historia **Teclado** si el componente tiene partes interactivas | El contrato (`props`, `states`, `content.examples`, `a11y`) | Si para escribirla hay que inventar contenido o un comportamiento que el contrato no dice, o si la historia **Teclado** falla porque el componente no se maneja bien con el teclado: es un fallo del componente, no una historia que falta |
| 4 | **Archivos generados sin regenerar** (`tokens.md`, `contraste.md`, `figma-map.md`, `resultados.md`, `src/styles/`, `componentes.md`, `relaciones.json`, `metrics/`) | Ejecuta el comando que los genera (`npm run tokens`, `contrast`, `figma-map`, `evals`, `checks`) y sube el resultado | El propio comando | Nunca se edita a mano un archivo generado. Si al regenerar **cambia el contenido de un modo que no se esperaba** (un componente baja de estado, una nota baja), eso no se tapa: se cuenta en la PR |
| 5 | **Figma desfasado respecto al código** (check `drift`) | Lo actualiza con las skills `tokens-to-figma` y `components-to-figma`, y anota el resultado en `figma/` | El código y los contratos, que mandan (ADR-003) | Si al actualizar Figma aparece algo **hecho en Figma que el código no tiene**: ver apartado 3 |

Reglas comunes a los cinco:

- **Siempre en una rama con PR.** Nunca en `main` (`AGENTS.md`).
- **La PR lo cuenta.** Lleva una lista **«Lo que he reparado solo»**, con una línea por arreglo: qué era, por qué tenía una única respuesta y dónde estaba escrita.
- **Después se vuelve a comprobar.** Se ejecutan otra vez los checks y `npm run tokens -- --check`, `npm run build` y `npm test`. Si el arreglo no los deja en verde, o hace falta un segundo arreglo que ya no cumple la regla de fondo, **se para** y se explica qué falta.
- **Un arreglo no cambia cómo se ve ni cómo se usa.** Cambiar un valor por su token es el mismo valor; si al comprobarlo cambia algo en pantalla, no era el mismo uso.
- **No se arregla un check tocando el check.** No se editan `scripts/checks/`, `excepciones.json`, los umbrales ni las reglas de `tokens/contrast-pairs.json` para ponerlos en verde, ni se salta ni se desactiva un test. Eso cambia lo que se comprueba, no lo que falla.
- **Las pantallas congeladas no se tocan.** `antes.tsx` (`scripts/checks/excepciones.json`) está congelada a propósito: sus fallos se enseñan, no se arreglan, aunque la reparación fuese automática.
- **Los evals no se tocan.** Los intentos y la revisión (`humanReviewed`) los confirma una persona; `evals/` solo se lee para corregir un intento (`AGENTS.md`).

### 3. Lo que decide siempre una persona

| Qué | Por qué no tiene una única respuesta |
|---|---|
| **Crear un token** | Hay que elegir nombre, capa y valor, y cada token obliga a sincronizar Figma (ADR-001). Se propone en la PR |
| **Un contraste que falla** | Se puede arreglar cambiando el color, el token que usa el componente o la regla, y cada una cambia el aspecto. Se informa y se propone; no se «arregla» cambiando `tokens/` ni `contrast-pairs.json` |
| **Cambiar un contrato o la API de un componente** | Props, variantes, valores por defecto y reglas de uso son lo que promete el DS a las pantallas y a Figma |
| **Un cambio hecho en Figma que no está en el código** | Puede ser un error o una decisión de diseño. Claude **no lo copia al código** ni lo pisa a ciegas: lo cuenta y lo propone por el camino del ADR-003 (token o contrato, PR y aprobación, y después Figma) |
| **Borrar un componente o marcarlo como `deprecated`** | Es una decisión de producto. Antes, Claude **enseña en `docs/relaciones.json` dónde se usa** (en qué pantallas, dentro de qué componentes y cuántas veces), con el archivo regenerado, y espera |
| **Fusionar a `main`** | Solo cuando la persona lo dice (`merge` o `fusiona`) |

Siguen siendo de una persona, como ya decía `AGENTS.md`: **un componente nuevo**, **un nombre nuevo del prop map** y **un ADR nuevo**.

Todo lo que **no** está en la tabla del apartado 2 también lo decide una persona. La lista de lo que se repara solo es cerrada: lo que no aparece, no se repara.

### 4. Los hallazgos de `docs/auditoria.md`

Siguen la misma regla de fondo:

- **Una imitación que se cambia por el componente sin cambiar cómo se ve se repara sola.** Por ejemplo, un `button` hecho a mano que es igual que un `Button` `secondary` de tamaño `md`: se sustituye por el componente con esa variante, y se comprueba que se ve igual.
- **Todo lo demás lo decide una persona:** una pieza que no existe en el DS (`falta un componente`), un contrato que falta documentar o confuso (`falta documentación`, `API confusa`), un componente sin usar y cualquier imitación que **solo se parezca** al componente y obligue a cambiar cómo se ve.
- **Una pantalla congelada no se repara**, aunque su hallazgo cumpla lo anterior (apartado 2).
- **La skill `ds-audit` sigue sin arreglar nada.** Audita e informa; reparar es un trabajo aparte, con esta regla, que nunca ocurre dentro de la auditoría.

## Consecuencias

### Lo que ganamos

- **Menos trabajo sin valor para las personas:** regenerar un archivo o cambiar un valor por su token ya no pide permiso, solo se cuenta en la PR.
- **Una frontera clara y comprobable:** ante un check en rojo, la pregunta «¿puedo arreglarlo yo?» tiene respuesta escrita.
- **Los checks siguen valiendo:** no se pueden poner en verde cambiando lo que miden.
- **Todo arreglo deja rastro** en la lista «Lo que he reparado solo» de la PR.

### Lo que cuesta

- **Hay casos en los que Claude para aunque «sería fácil»:** si hay dos tokens con el mismo valor, o un contraste que falla por poco, espera a una persona.
- **«El mismo uso» y «sin cambiar cómo se ve» necesitan criterio.** Quien revisa la PR comprueba que la lista «Lo que he reparado solo» dice la verdad; si un arreglo debió ser una decisión, se revierte y se corrige esta regla con un ADR nuevo.
- **La lista de lo reparable es cerrada:** un tipo de arreglo nuevo exige un ADR nuevo antes de hacerse solo.

### Lo que no cambia

- **Las 5 reglas críticas** de `AGENTS.md` y los ADR 001 a 004. Quién aprueba (lago-gif) sigue siendo el mismo.
- **El estado de los componentes** se sigue calculando y nunca se edita a mano (ADR-004); `deprecated` sigue siendo el único manual.
- **Figma sigue reflejando el código** (ADR-003): este ADR solo dice que ese reflejo se actualiza sin pedir permiso.
- **Ningún componente, token ni contrato cambia por este ADR.**
