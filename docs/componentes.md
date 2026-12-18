# Estado de los componentes

> Archivo **generado** por `npm run checks`. No se edita a mano: el estado se calcula (ADR-004) y cada ❌ dice qué falta.

| Componente | Estado | 1. Contrato y código | 2. Historias y test | 3. Solo tokens | 4. Accesibilidad | 5. Evals | Figma |
|---|---|---|---|---|---|---|---|
| Badge | ✅ stable | ✅ | ✅ | ✅ | ✅ | — | ✅ |
| Button | ✅ stable | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Card | ✅ stable | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Dialog | ✅ stable | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Input | ✅ stable | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Switch | ✅ stable | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Textarea | ✅ stable | ✅ | ✅ | ✅ | ✅ | — | ✅ |
| Toast | ✅ stable | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |

## Qué significa cada estado

- **draft:** existe, pero falla algún criterio.
- **beta:** cumple los 5 criterios.
- **stable:** `beta` y además está en Figma y alineado con el código.
- **deprecated:** el único que se marca a mano, con el campo `deprecated` de su contrato.

## Los criterios

1. **Contrato y código:** su ficha en `contracts/` es válida, y las props, valores, valores por defecto y tokens del contrato son los del código.
2. **Historias y test:** tiene historia de Storybook de cada variante y de cada estado, y su test de lógica pasa.
3. **Solo tokens:** ningún valor escrito a mano (colores, medidas, clases que no salgan de sus tokens).
4. **Accesibilidad:** contraste, historia **Teclado** y panel Accessibility de Storybook sin fallos.
5. **Evals:** los encargos de `evals/` que usan el componente acaban bien (al menos 4 de 5 intentos revisados). Si ningún encargo lo usa, no cuenta (—).
- **Figma:** consta en `figma/components.json` y sus propiedades (nombre, tipo, valores, valor por defecto y orden) coinciden con `docs/figma-map.md`.

## Lo que falta

Nada: todo cumple.
