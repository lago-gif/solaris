# AGENTS.md

Manual de trabajo para agentes de IA en este repositorio. Léelo entero antes de cada tarea.

## Qué es

**solaris-ds** es el design system de **solaris-app**, una app de salud personal. En su portal, cada persona ve:

- sus recetas y la medicación que tiene que tomar;
- los análisis y chequeos que se ha hecho en el año;
- sus citas (médico, dentista, oftalmólogo…).

También puede grabar consultas y tomar notas, hablar con un agente de IA sobre cómo se siente, ponerse objetivos de revisiones anuales (vista, dientes, medicina general) y seguirlo todo en un panel de datos y métricas.

solaris-ds aporta los tokens y los componentes con los que se construye esa app. Más contexto en el [README](./README.md).

Ten siempre presente que son **datos de salud** y que la usan personas de cualquier edad y soltura digital:
- La accesibilidad (WCAG 2.2 AA) es obligatoria en todo componente: sigue las 4 reglas de [`docs/accesibilidad.md`](docs/accesibilidad.md).
- Los estados de salud nunca se comunican solo con color: siempre con texto o icono además.
- La UI del agente de IA deja claro que habla una IA y que no sustituye al personal sanitario.
- Grabar, guardar o compartir datos siempre se muestra y se confirma.

## Tecnología

| Qué | Con qué | Dónde |
|---|---|---|
| Componentes | **React** con **TypeScript** | `src/components/`. Se importan siempre de `@/components` (`src/components/index.ts`) |
| Desarrollo y compilación | **Vite** | `vite.config.ts` |
| Tokens | **JSON en formato DTCG** | `tokens/tokens.json`. Cómo se crean y se nombran: [`tokens/README.md`](tokens/README.md). Su clase de Tailwind: `docs/tokens.md` |
| Estilos | **Tailwind CSS** | `src/styles/`, generado con `npm run tokens` |
| Iconos | **Tabler Icons** (`@tabler/icons-react`) | |
| Catálogo | **Storybook** | Una historia `*.stories.tsx` junto a cada componente. Estado de cada uno: [`docs/componentes.md`](docs/componentes.md) |
| Contratos | **JSON Schema** | `contracts/`, uno por componente, con el molde `contracts/contract.schema.json` |
| Tests | **Vitest** y **Testing Library** | Un `*.test.tsx` junto a cada componente |
| Librerías de componentes | **Ninguna**: los componentes se crean desde cero | |

Reglas:
- **No instales librerías de componentes ni de UI** (MUI, Chakra, shadcn/ui, Radix, Headless UI, Ant Design, etc.). Si crees que hace falta una, pregunta antes.
- **Iconos solo de Tabler Icons.** No mezcles otros sets ni pegues SVG sueltos si existe el icono en Tabler.
- **Estilos solo con las clases de los tokens.** Un componente usa solo las clases de sus tokens de componente; nada de valores sueltos (`#3a7bd5`, `13px`, `bg-blue-700`). Si falta un token, se añade en `tokens/tokens.json` y se regenera con `npm run tokens`; `src/styles/` y `docs/tokens.md` no se editan a mano.
- **Nombres de props y variantes según [`docs/prop-map.md`](docs/prop-map.md).** Un nombre que no esté ahí se propone en esa misma tabla (ADR-002).
- **Antes de usar o cambiar un componente, lee su contrato** en `contracts/`. Si cambias sus props, estados o tokens, actualiza el contrato en la misma PR.
- **TypeScript estricto**: tipa las props de cada componente y no uses `any`.

## Cómo trabajamos

- **Idioma:** responde, comenta y escribe documentación en **español**.
- **Siempre en una rama con PR.** No subas cambios directamente a `main`. Crea una rama, haz los commits ahí y abre una pull request.
- **Antes de abrir la PR, comprueba** con los comandos de `package.json`: `npm run lint`, `npm test`, `npm run build`, `npm run build-storybook`, y si tocas tokens, `npm run tokens -- --check` y `npm run contrast`. Las pruebas de teclado y accesibilidad de cada componente están en sus historias de Storybook.
- **Explica los cambios sin jerga**, tanto en la descripción de la PR como al resumir el trabajo: qué ha cambiado, por qué y cómo se nota (por ejemplo, "el botón ahora se ve con foco al navegar con teclado"). Si un término técnico es inevitable, explícalo en una frase.
- **Si cambias `package.json`, actualiza `package-lock.json` en la misma PR.** Instala o actualiza dependencias con `npm install` para que el lock se regenere, y sube los dos archivos juntos.

## Decisiones

Las decisiones del design system viven en `docs/adr/`, una por archivo (ADR: registro de una decisión, con su contexto y sus consecuencias).

- **Léelas antes de proponer cualquier cambio que afecte al alcance o a los principios**: qué entra en solaris-ds, tokens, nombres de props, accesibilidad o reglas de salud.
- **Nunca las contradigas sin escribir un ADR nuevo.** Si una tarea choca con un ADR, no la hagas por tu cuenta. Explica el conflicto y propón un ADR nuevo que sustituya al anterior.
- **Cada ADR nuevo se apunta en esta tabla en la misma PR** en la que se crea.

| ADR | Decisión | Estado |
|---|---|---|
| [ADR-001 · Alcance y principios](docs/adr/001-alcance.md) | Alcance (web React, una marca, tema claro), tokens semánticos y 5 principios comprobables | Aceptado. Sustituido en parte por ADR-002 (la prop `tone`, la prop `error` y el principio 3) |
| [ADR-002 · API de los componentes](docs/adr/002-api.md) | Nombres de props y variantes según `docs/prop-map.md`, el nombre que un agente usaría por defecto, atributos de HTML que no se renombran y quién decide un nombre nuevo | Aceptado |
