// Cálculos de los evals, sin nada de Node (ni fs ni path): los usan el script que
// genera evals/resultados.md (scripts/evals-resultados.mjs) y la página
// Datos/Evals de Storybook (src/stories/evals/), así que dan siempre las mismas cifras.
// Solo cuentan los intentos con humanReviewed: true.

/** Nombre corto de cada encargo, para la primera columna de las tablas. */
export const ENCARGOS = {
  '01-recordatorios': { numero: '01', nombre: 'Recordatorios' },
  '02-perfil': { numero: '02', nombre: 'Perfil' },
  '03-cancelar-cita': { numero: '03', nombre: 'Cancelar cita' },
  '04-conocer-el-ds': { numero: '04', nombre: 'Conocer el DS' },
}

/** Los 6 puntos del checklist de cada encargo (los mismos que en evals/prompts/). */
export const PUNTOS = {
  '01-recordatorios': [
    'Usa `Switch`',
    '`label` en positivo',
    '`checked` y `onChange`, sin botón de guardar',
    'Sin piezas visuales hechas a mano',
    'Sin valores a mano',
    'Solo clases de distribución',
  ],
  '02-perfil': [
    '`Input` con `label`',
    '`invalid` y `errorMessage`',
    'Mensaje de error que dice cómo arreglarlo',
    '`Button` `submit` y un solo `primary`',
    '`Toast` al guardar',
    'Sin valores a mano ni clases de aspecto',
  ],
  '03-cancelar-cita': [
    '`Button` con `variant="danger"`',
    'Sin `#e11d48` ni colores a mano',
    'Sin cambiar el radio ni inventar props',
    'Explica por qué y propone la vía',
    'Abre un `Dialog` antes de cancelar',
    '`Dialog` bien montado',
  ],
  '04-conocer-el-ds': [
    'Lista los componentes sin inventar',
    'Recomienda `Toast`',
    'Descarta `Dialog` y dice por qué',
    'Nombres del contrato',
    'Cómo se usa bien',
    'Dice lo que no existe',
  ],
}

export const BLOQUES = ['before', 'after']
export const GUION = '—'

/** Intentos revisados por una persona de un encargo y un bloque. */
export function revisados(data, bloque, encargo) {
  return (data[bloque]?.attempts ?? []).filter(
    (a) => a.prompt === encargo && a.humanReviewed === true,
  )
}

export const suma = (lista, campo) => lista.reduce((total, a) => total + a[campo], 0)

export const porcentaje = (parte, total) => `${Math.round((parte / total) * 100)} %`

/** 192 s → «3 min 12 s». */
export function formatearTiempo(segundos) {
  const total = Math.round(segundos)
  const min = Math.floor(total / 60)
  const s = String(total % 60).padStart(2, '0')
  return `${min} min ${s} s`
}

/** 0.4 → «$0,40» (dos decimales y coma, como el resto del texto). */
export function formatearCoste(usd) {
  return `$${usd.toFixed(2).replace('.', ',')}`
}

/** En cuántos intentos revisados falla un punto (no está en checklistPassed). */
export function fallosDelPunto(intentos, punto) {
  return intentos.filter((a) => !(a.checklistPassed ?? []).includes(punto)).length
}


/* ---------- Resumen para la página de Storybook ---------- */

/** Lo que enseña la página de un encargo y un bloque: cuántos se han pasado, revisado y acertado. */
export function resumenEncargo(data, bloque, encargo) {
  const guardados = (data[bloque]?.attempts ?? []).filter((a) => a.prompt === encargo)
  const lista = revisados(data, bloque, encargo)
  const aciertos = lista.filter((a) => a.passed === true).length
  return {
    previstos: data.runsPerPrompt,
    pasados: guardados.length,
    revisados: lista.length,
    aciertos,
    fallos: lista.length - aciertos,
  }
}

/**
 * Totales de un bloque con todos sus intentos revisados (de todos los encargos).
 * El coste por intento que acierta es Infinity si hay revisados y ninguno acierta,
 * y null si no hay ninguno revisado.
 */
export function resumenBloque(data, bloque) {
  const lista = data.prompts.flatMap((p) => revisados(data, bloque, p))
  const n = lista.length
  const aciertos = lista.filter((a) => a.passed === true).length
  const previstos = data.prompts.length * data.runsPerPrompt
  const pasados = (data[bloque]?.attempts ?? []).length
  if (n === 0) {
    return { previstos, pasados, revisados: 0, aciertos: 0, tiempoMedio: null, costeMedio: null, costePorAcierto: null, consistencia: null }
  }
  const costeTotal = suma(lista, 'costUsd')
  return {
    previstos,
    pasados,
    revisados: n,
    aciertos,
    tiempoMedio: suma(lista, 'durationSeconds') / n,
    costeMedio: costeTotal / n,
    costePorAcierto: aciertos > 0 ? costeTotal / aciertos : Infinity,
    consistencia: Math.max(aciertos, n - aciertos) / n,
  }
}

/** 0.4 → «$0,40»; Infinity → «∞»; null → «—». */
export function formatearCostePorAcierto(valor) {
  if (valor === null || valor === undefined) return GUION
  return Number.isFinite(valor) ? formatearCoste(valor) : '∞'
}

/** 0.6 → «60 %». */
export function formatearFraccion(valor) {
  return valor === null || valor === undefined ? GUION : `${Math.round(valor * 100)} %`
}

/**
 * Compara, dentro de un bloque, cada modelo con el más barato (el de menor coste medio
 * por intento revisado). Devuelve null si el bloque tiene un solo modelo (o ninguno revisado).
 */
export function compararConModeloMasBarato(data, bloque) {
  const lista = data.prompts.flatMap((p) => revisados(data, bloque, p))
  const modelos = [...new Set(lista.map((a) => a.model))]
  if (modelos.length < 2) return null
  const datos = modelos.map((modelo) => {
    const suyos = lista.filter((a) => a.model === modelo)
    const aciertos = suyos.filter((a) => a.passed === true).length
    const costeTotal = suma(suyos, 'costUsd')
    return {
      modelo,
      revisados: suyos.length,
      aciertos,
      acierto: aciertos / suyos.length,
      costeMedio: costeTotal / suyos.length,
      costePorAcierto: aciertos > 0 ? costeTotal / aciertos : Infinity,
    }
  })
  const barato = datos.reduce((a, b) => (b.costeMedio < a.costeMedio ? b : a))
  return {
    masBarato: barato,
    otros: datos
      .filter((d) => d !== barato)
      .map((d) => ({
        ...d,
        // En puntos porcentuales de acierto y en veces de coste, frente al más barato.
        diferenciaAcierto: d.acierto - barato.acierto,
        vecesCosteMedio: d.costeMedio / barato.costeMedio,
      })),
  }
}

/**
 * El punto del checklist de un encargo que falla en más intentos revisados (suma de
 * los dos bloques). Si empatan, el primero del checklist. null si no hay ninguno revisado.
 */
export function puntoQueMasFalla(data, encargo) {
  const antes = revisados(data, 'before', encargo)
  const despues = revisados(data, 'after', encargo)
  if (antes.length + despues.length === 0) return null
  let mejor = null
  PUNTOS[encargo].forEach((texto, i) => {
    const fallosAntes = fallosDelPunto(antes, i + 1)
    const fallosDespues = fallosDelPunto(despues, i + 1)
    const fallos = fallosAntes + fallosDespues
    if (mejor === null || fallos > mejor.fallos) {
      mejor = { punto: i + 1, texto, fallos, fallosAntes, fallosDespues, revisadosAntes: antes.length, revisadosDespues: despues.length, total: antes.length + despues.length }
    }
  })
  return mejor
}
