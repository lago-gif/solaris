import { Fragment } from 'react'
import type { ReactNode } from 'react'
import { IconAlertTriangle, IconChecklist, IconClockHour4, IconInfoCircle } from '@tabler/icons-react'
import { Badge, Card } from '@/components'
import {
  BLOQUES,
  ENCARGOS,
  compararConModeloMasBarato,
  formatearCoste,
  formatearCostePorAcierto,
  formatearFraccion,
  formatearTiempo,
  puntoQueMasFalla,
  resumenBloque,
  resumenEncargo,
} from '../../../scripts/evals-calculos.mjs'
import type { NombreBloque, Resultados } from '../../../scripts/evals-calculos.mjs'

// Página Datos/Evals: lee evals/resultados.json y enseña el acierto de Claude con y sin las reglas del DS.
// Todas las cifras salen de scripts/evals-calculos.mjs, el mismo que genera evals/resultados.md.
// Solo cuentan los intentos revisados por una persona (humanReviewed: true).

const NOMBRE_BLOQUE: Record<NombreBloque, { titulo: string; rama: string }> = {
  before: { titulo: 'Antes', rama: 'antes, sin reglas' },
  after: { titulo: 'Después', rama: 'main, con reglas' },
}

/**
 * Barra de acierto: una casilla por cada intento previsto (runsPerPrompt).
 * Acierta = marca de la marca; falla = peligro; sin contar (sin pasar o sin revisar) = vacía.
 * El significado nunca va solo en el color: el texto «3 de 5» y la leyenda lo dicen también.
 */
function BarraAcierto({ previstos, aciertos, fallos }: { previstos: number; aciertos: number; fallos: number }) {
  const casillas = Array.from({ length: previstos }, (_, i) => (i < aciertos ? 'acierta' : i < aciertos + fallos ? 'falla' : 'vacia'))
  const estilo = {
    acierta: 'bg-background-brand',
    falla: 'bg-background-danger',
    vacia: 'border-width-default border-border-neutral-strong bg-background-neutral',
  } as const
  return (
    <div
      role="img"
      aria-label={`${aciertos} de ${previstos} intentos aciertan, ${fallos} fallan y ${previstos - aciertos - fallos} sin contar`}
      className="flex flex-1 gap-space-xs"
    >
      {casillas.map((tipo, i) => (
        <span key={i} className={`h-space-sm flex-1 rounded-radius-full ${estilo[tipo]}`} />
      ))}
    </div>
  )
}

/** Los textos del checklist llevan `código` entre comillas invertidas: aquí se pintan como <code>. */
function ConCodigo({ texto }: { texto: string }) {
  return (
    <>
      {texto.split('`').map((trozo, i) => (i % 2 === 1 ? <code key={i}>{trozo}</code> : <Fragment key={i}>{trozo}</Fragment>))}
    </>
  )
}

/** Una fila de un encargo: el bloque, su barra y «3 de 5». */
function FilaBloque({ data, bloque, encargo }: { data: Resultados; bloque: NombreBloque; encargo: string }) {
  const r = resumenEncargo(data, bloque, encargo)
  const { titulo, rama } = NOMBRE_BLOQUE[bloque]
  return (
    <div className="flex flex-col gap-space-xs">
      <div className="flex items-center gap-space-md">
        <span className="w-space-4xl shrink-0 text-label font-label text-text-neutral">{titulo}</span>
        <BarraAcierto previstos={r.previstos} aciertos={r.aciertos} fallos={r.fallos} />
        <span className="shrink-0 text-label font-label text-text-neutral">
          {r.aciertos} de {r.previstos}
        </span>
      </div>
      <div className="flex flex-wrap items-center gap-space-sm pl-space-4xl">
        <span className="text-caption text-text-neutral-subtle">({rama})</span>
        {r.pasados === 0 ? (
          <Badge size="sm" variant="warning" iconStart={IconAlertTriangle}>
            Todavía no se ha pasado ningún intento
          </Badge>
        ) : (
          <>
            <Badge size="sm" variant="neutral" iconStart={IconChecklist}>
              Pasados {r.pasados} de {r.previstos}
            </Badge>
            <Badge size="sm" variant={r.revisados === 0 ? 'info' : 'success'} iconStart={r.revisados === 0 ? IconInfoCircle : IconChecklist}>
              Revisados {r.revisados} de {r.previstos}
            </Badge>
          </>
        )}
      </div>
    </div>
  )
}

function Seccion({ titulo, children, intro }: { titulo: string; intro?: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-space-md">
      <div className="flex flex-col gap-space-xs">
        <h2 className="text-title font-title text-text-neutral">{titulo}</h2>
        {intro && <p className="text-body text-text-neutral-subtle">{intro}</p>}
      </div>
      {children}
    </section>
  )
}

/** Fila «nombre → valor» de una tarjeta de totales. */
function Dato({ nombre, children }: { nombre: string; children: ReactNode }) {
  return (
    <div className="flex items-baseline justify-between gap-space-md border-t-width-default border-border-neutral pt-space-xs">
      <dt className="text-body text-text-neutral-subtle">{nombre}</dt>
      <dd className="text-right text-label font-label text-text-neutral">{children}</dd>
    </div>
  )
}

function TotalBloque({ data, bloque }: { data: Resultados; bloque: NombreBloque }) {
  const t = resumenBloque(data, bloque)
  const comparacion = compararConModeloMasBarato(data, bloque)
  const { titulo, rama } = NOMBRE_BLOQUE[bloque]
  const modelo = data[bloque].model
  return (
    <Card title={`Total ${titulo.toLowerCase()}`} description={rama} headingLevel={3} iconStart={IconClockHour4}>
      {t.pasados === 0 ? (
        <Badge variant="warning" iconStart={IconAlertTriangle}>
          Todavía no se ha pasado ningún intento
        </Badge>
      ) : (
        <dl className="flex flex-col gap-space-xs">
          <Dato nombre="Intentos pasados">
            {t.pasados} de {t.previstos}
          </Dato>
          <Dato nombre="Intentos revisados">
            {t.revisados} de {t.previstos}
          </Dato>
          <Dato nombre="Acierto">{t.revisados === 0 ? '—' : `${t.aciertos} de ${t.revisados} (${formatearFraccion(t.aciertos / t.revisados)})`}</Dato>
          <Dato nombre="Tiempo medio">{t.tiempoMedio === null ? '—' : formatearTiempo(t.tiempoMedio)}</Dato>
          <Dato nombre="Coste medio">{t.costeMedio === null ? '—' : formatearCoste(t.costeMedio)}</Dato>
          <Dato nombre="Coste por intento que acierta">{formatearCostePorAcierto(t.costePorAcierto)}</Dato>
          <Dato nombre="Consistencia">{formatearFraccion(t.consistencia)}</Dato>
          <Dato nombre="Frente al modelo más barato">
            {comparacion === null
              ? `Sin comparación: solo hay un modelo${modelo ? ` (${modelo})` : ''}`
              : comparacion.otros
                  .map(
                    (o) =>
                      `${o.modelo}: ${o.vecesCosteMedio.toFixed(1).replace('.', ',')}× el coste y ${o.diferenciaAcierto >= 0 ? '+' : ''}${Math.round(o.diferenciaAcierto * 100)} puntos de acierto frente a ${comparacion.masBarato.modelo}`,
                  )
                  .join('. ')}
          </Dato>
        </dl>
      )}
      {t.pasados > 0 && t.revisados === 0 && (
        <p className="mt-space-md text-body text-text-neutral-subtle">
          Ningún intento está revisado por una persona, así que todavía no cuenta ninguna cifra.
        </p>
      )}
    </Card>
  )
}

function PuntoFalla({ data, encargo }: { data: Resultados; encargo: string }) {
  const { numero, nombre } = ENCARGOS[encargo]
  const p = puntoQueMasFalla(data, encargo)
  return (
    <Card title={`${numero} · ${nombre}`} headingLevel={3}>
      {p === null ? (
        <Badge variant="info" iconStart={IconInfoCircle}>
          Sin intentos revisados: todavía no se sabe qué punto falla más
        </Badge>
      ) : (
        <div className="flex flex-col gap-space-sm">
          <p className="text-body text-text-neutral">
            <strong className="font-label">Punto {p.punto}:</strong> <ConCodigo texto={p.texto} />
          </p>
          <Badge variant={p.fallos === 0 ? 'success' : 'danger'} iconStart={p.fallos === 0 ? IconChecklist : IconAlertTriangle}>
            {p.fallos === 0 ? 'No falla en ningún intento revisado' : `Falla en ${p.fallos} de ${p.total} intentos revisados`}
          </Badge>
          <p className="text-caption text-text-neutral-subtle">
            Antes: {p.fallosAntes} de {p.revisadosAntes} · Después: {p.fallosDespues} de {p.revisadosDespues}
          </p>
        </div>
      )}
    </Card>
  )
}

/** La página completa. */
export function PanelEvals({ data }: { data: Resultados }) {
  const previstos = data.prompts.length * data.runsPerPrompt * BLOQUES.length
  const revisados = BLOQUES.reduce((n, b) => n + resumenBloque(data, b).revisados, 0)
  return (
    <main className="flex flex-col gap-space-2xl bg-background-neutral p-space-xl font-sans text-text-neutral">
      <header className="flex flex-col gap-space-xs">
        <h1 className="text-heading font-heading text-text-neutral">Evals: cuántas veces acierta Claude con el DS</h1>
        <p className="text-body text-text-neutral-subtle">
          Compara la rama <code>antes</code> (sin reglas) con <code>main</code> (con reglas). <strong>Solo cuentan los intentos revisados por una persona.</strong>{' '}
          Ahora cuentan {revisados} de {previstos}.
        </p>
      </header>

      <Seccion titulo="Acierto por encargo" intro={`Cada barra tiene una casilla por intento previsto (${data.runsPerPrompt}). Una casilla llena es un intento revisado: marca de la marca si acierta los 6 puntos y roja si falla; vacía es un intento que no se ha pasado o no está revisado.`}>
        <div className="grid grid-cols-1 gap-space-md lg:grid-cols-2">
          {data.prompts.map((encargo) => (
            <Card key={encargo} title={`${ENCARGOS[encargo].numero} · ${ENCARGOS[encargo].nombre}`} headingLevel={3}>
              <div className="flex flex-col gap-space-md">
                {BLOQUES.map((bloque) => (
                  <FilaBloque key={bloque} data={data} bloque={bloque} encargo={encargo} />
                ))}
              </div>
            </Card>
          ))}
        </div>
      </Seccion>

      <Seccion titulo="Total de cada bloque" intro="Con todos los intentos revisados de los cuatro encargos. El coste es una estimación.">
        <div className="grid grid-cols-1 gap-space-md lg:grid-cols-2">
          {BLOQUES.map((bloque) => (
            <TotalBloque key={bloque} data={data} bloque={bloque} />
          ))}
        </div>
      </Seccion>

      <Seccion titulo="Punto del checklist que más falla" intro="Suma de los dos bloques, entre los intentos revisados de cada encargo.">
        <div className="grid grid-cols-1 gap-space-md lg:grid-cols-2">
          {data.prompts.map((encargo) => (
            <PuntoFalla key={encargo} data={data} encargo={encargo} />
          ))}
        </div>
      </Seccion>
    </main>
  )
}
