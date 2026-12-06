# ADR-003 · Fuente de verdad: los tokens y los contratos mandan

| | |
|---|---|
| **Estado** | Aceptado |
| **Fecha** | 6 de diciembre de 2026 |
| **Autor** | lago-gif |
| **Decide** | lago-gif |
| **Completa a** | [ADR-001](./001-alcance.md) (`tokens/tokens.json` es la única fuente de los tokens) y [ADR-002](./002-api.md) (Figma usa los mismos nombres que el código). No sustituye a ninguno. |

## Estado

**Aceptado** el 6 de diciembre de 2026.

Esta decisión se aplica a todo cambio de tokens, de contratos, de Figma y de Storybook. Para cambiarla, se escribe un ADR nuevo que la sustituya; este archivo no se edita para cambiar lo decidido.

## Contexto

solaris-ds existe en cuatro sitios a la vez: los **tokens** (`tokens/tokens.json`), los **contratos** de los componentes (`contracts/*.json`), **Figma** y **Storybook**. Desde que los tokens se sincronizan con Figma (`figma/variables.json`), un mismo valor vive en más de un lugar.

Sin una regla, cuando dos no coinciden nadie sabe cuál tiene razón. Y la tentación es arreglar el que se ve: cambiar un valor en Figma "porque así se ve mejor" y copiarlo después al código, o al revés. Cada arreglo a mano abre una diferencia nueva, y con agentes de IA generando código a partir de Figma, un valor suelto se propaga a cada pantalla.

## Decisión

### 1. Los tokens y los contratos mandan

- **`tokens/tokens.json`** es la fuente de todos los valores visuales (color, tipografía, espaciado, radios, bordes, sombras). Es lo que dice el ADR-001.
- **`contracts/*.json`** son la fuente de lo que es y de cómo se usa cada componente: sus props, variantes, tamaños y reglas de uso.
- Lo que dicen no se discute con lo que se ve en Figma o en Storybook: se cambia en ellos, con una PR.

### 2. Figma y Storybook son reflejos

- **Figma** refleja los tokens y los contratos. Sus variables, estilos y componentes se crean con las skills del proyecto (`tokens-to-figma`, y las de iconos y componentes cuando existan) y se anotan en `figma/`.
- **Storybook** refleja el código: sus historias se escriben a partir de los componentes y de sus contratos.
- Un reflejo no se edita para cambiar lo que refleja. Un valor cambiado a mano en Figma o en una historia es una diferencia, no una decisión.

### 3. Si no coinciden, se actualiza Figma, no los tokens

Cuando Figma y los tokens (o los contratos) dicen cosas distintas, **gana el código**: se corrige Figma volviendo a ejecutar la skill. Los tokens no se tocan para que cuadren con Figma.

Si la diferencia en Figma es en realidad un cambio de diseño que se quiere conservar, se hace por el camino normal, en este orden:

1. Se propone el cambio en `tokens/tokens.json` (o en el contrato) en una PR.
2. **lago-gif** lo aprueba, como cualquier token nuevo o cambiado (ADR-001, Gobierno).
3. Después, en esa misma PR, se sincroniza Figma con la skill.

Así el cambio siempre va del código a Figma, nunca al revés. Storybook sigue la misma regla: si una historia no coincide con el contrato, se arregla la historia.

### 4. Cómo se comprueba

Es la quinta regla crítica de `AGENTS.md`: **tokens y Figma sin diferencias**.

- Si una PR cambia `tokens/tokens.json`, incluye también `figma/variables.json` con un `syncedAt` posterior al cambio.
- El número de variables de cada colección de Figma coincide con el de tokens de su capa en `tokens.json` (sin los breakpoints ni las sombras, que no son variables).
- Una diferencia que se encuentra en Figma se corrige en Figma y se dice en la PR; no se corrige en los tokens.

## Consecuencias

### Lo que ganamos

- **Una respuesta clara** cuando algo no coincide: manda el código.
- **Agentes más fiables:** generan código a partir de tokens y contratos, que siempre están al día, y no de un diseño que puede haberse movido a mano.
- **Cambios con rastro:** todo cambio de valor pasa por una PR y por una aprobación, y deja el registro en `figma/variables.json`.

### Lo que cuesta

- **Quien diseña no cambia valores en Figma directamente.** Si quiere un valor nuevo, lo propone como token y espera a que se apruebe.
- **Cada cambio de tokens obliga a sincronizar Figma** en la misma PR, con el tiempo que lleva.
- **Un cambio en Figma que no pasa por una PR se pierde** la próxima vez que se sincronice.

### Lo que no cambia

- **Los nombres de los tokens y de las props** (ADR-001 y ADR-002).
- **Quién aprueba:** lago-gif, igual que antes.
