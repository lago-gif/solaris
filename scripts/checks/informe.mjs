// Lo que se escribe con el resultado de los checks: docs/componentes.md, metrics/metrics.json y docs/relaciones.json.
import { CRITERIOS } from './estado.mjs'

const icono = (c) => (c.cuenta === false ? '—' : c.cumple ? '✅' : '❌')
const ICONO_ESTADO = { draft: '🚧 draft', beta: '🧪 beta', stable: '✅ stable', deprecated: '⛔ deprecated' }

/** docs/componentes.md: generado, no se edita. Sin fecha, para que `--check` pueda compararlo. */
export function generarComponentesMd(estados) {
  const filas = Object.entries(estados).map(([nombre, e]) => {
    const f = { cumple: e.figma.cumple }
    return `| ${nombre} | ${ICONO_ESTADO[e.estado]} | ${[1, 2, 3, 4, 5].map((k) => icono(e.criterios[k])).join(' | ')} | ${icono(f)} |`
  })
  const pendientes = Object.entries(estados).flatMap(([nombre, e]) => [
    ...[1, 2, 3, 4, 5].flatMap((k) => e.criterios[k].falta.map((m) => `- **${nombre}** · ${CRITERIOS[k]}: ${m}`)),
    ...e.figma.falta.map((m) => `- **${nombre}** · Figma: ${m}`),
  ])
  return `# Estado de los componentes

> Archivo **generado** por \`npm run checks\`. No se edita a mano: el estado se calcula (ADR-004) y cada ❌ dice qué falta.

| Componente | Estado | ${[1, 2, 3, 4, 5].map((k) => `${k}. ${CRITERIOS[k]}`).join(' | ')} | Figma |
|---|---|---|---|---|---|---|---|
${filas.join('\n')}

## Qué significa cada estado

- **draft:** existe, pero falla algún criterio.
- **beta:** cumple los 5 criterios.
- **stable:** \`beta\` y además está en Figma y alineado con el código.
- **deprecated:** el único que se marca a mano, con el campo \`deprecated\` de su contrato.

## Los criterios

1. **Contrato y código:** su ficha en \`contracts/\` es válida, y las props, valores, valores por defecto y tokens del contrato son los del código.
2. **Historias y test:** tiene historia de Storybook de cada variante y de cada estado, y su test de lógica pasa.
3. **Solo tokens:** ningún valor escrito a mano (colores, medidas, clases que no salgan de sus tokens).
4. **Accesibilidad:** contraste, historia **Teclado** y panel Accessibility de Storybook sin fallos.
5. **Evals:** los encargos de \`evals/\` que usan el componente acaban bien (al menos 4 de 5 intentos revisados). Si ningún encargo lo usa, no cuenta (—).
- **Figma:** consta en \`figma/components.json\` y sus propiedades (nombre, tipo, valores, valor por defecto y orden) coinciden con \`docs/figma-map.md\`.

## Lo que falta

${pendientes.length ? pendientes.join('\n') : 'Nada: todo cumple.'}
`
}

/** Añade o sustituye la entrada de la fecha en el histórico de cada componente. */
export function actualizarMetricas(previas, fecha, estados) {
  const salida = { generado: fecha, componentes: {} }
  for (const [nombre, e] of Object.entries(estados)) {
    const criterios = Object.fromEntries([1, 2, 3, 4, 5].map((k) => [k, { nombre: CRITERIOS[k], cuenta: e.criterios[k].cuenta !== false, cumple: e.criterios[k].cumple, falta: e.criterios[k].falta }]))
    const ultimo = { fecha, estado: e.estado, criterios, figma: e.figma }
    const resumen = { fecha, estado: e.estado, criterios: Object.fromEntries([1, 2, 3, 4, 5].map((k) => [k, e.criterios[k].cumple])), figma: e.figma.cumple }
    const historico = (previas?.componentes?.[nombre]?.history ?? []).filter((h) => h.fecha !== fecha)
    historico.push(resumen)
    historico.sort((a, b) => a.fecha.localeCompare(b.fecha))
    salida.componentes[nombre] = { latest: ultimo, history: historico }
  }
  return salida
}
