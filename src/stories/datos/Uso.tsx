import { Badge, Card } from '@/components'
import metricas from '../../../metrics/metrics.json'
import { Dato } from './Dato'
import { Grafico } from './Grafico'
import { Pagina, Rejilla, Seccion } from './Pagina'
import { verFecha, verPorcentaje, veredictoDeLetra } from './formato'
import type { CategoriaDeUso, Gravedad, MetricasDelDS, TipoDeFriccion } from './tipos'

// Página Datos/Uso: cómo se usa el design system en las pantallas. Todo sale de metrics/metrics.json (clave
// "auditoria"), que escribe la skill ds-audit; el informe completo está en docs/auditoria.md.

const CATEGORIAS: { id: CategoriaDeUso; titulo: string; mide: string }[] = [
  { id: 'usoDeComponentes', titulo: 'Uso de componentes', mide: 'Porcentaje de componentes que se usan en alguna pantalla o dentro de otro componente.' },
  { id: 'componentesFrenteAHtml', titulo: 'Componentes frente a HTML a mano', mide: 'Porcentaje medio de elementos de cada pantalla que están hechos con componentes del DS.' },
  { id: 'tokens', titulo: 'Tokens', mide: 'Porcentaje de clases de aspecto (color, texto, radio, sombra, espacio) que salen de un token que existe.' },
  { id: 'reglasDeUso', titulo: 'Reglas de uso', mide: 'Porcentaje de reglas de uso revisadas (neverUseFor, guidelines, content y tokens/README.md) que se cumplen.' },
  { id: 'duplicados', titulo: 'Duplicados', mide: 'Porcentaje de componentes que nadie imita a mano ni usa con estilos pisados.' },
]

const GRAVEDAD: Record<Gravedad, { texto: string; variante: 'danger' | 'warning' | 'info'; explicacion: string }> = {
  critico: { texto: 'Crítico', variante: 'danger', explicacion: 'Puede dañar a la persona o a sus datos, o rompe una regla de salud o de accesibilidad. Resta 10 puntos.' },
  aviso: { texto: 'Aviso', variante: 'warning', explicacion: 'Rompe una regla del DS sin dañar a nadie: una imitación, un estilo pisado, un componente general sin usar. Resta 4 puntos.' },
  info: { texto: 'Info', variante: 'info', explicacion: 'Una mejora o algo que puede ser correcto. Resta 1 punto.' },
}
const ORDEN: Gravedad[] = ['critico', 'aviso', 'info']

const TIPOS: { id: TipoDeFriccion; explicacion: string }[] = [
  { id: 'falta documentación', explicacion: 'La pieza o la regla existía, pero el contrato no dice cuándo usarla.' },
  { id: 'API confusa', explicacion: 'Está documentada, pero su forma de usarla lleva al error.' },
  { id: 'falta un componente', explicacion: 'No hay nada en el DS para esa función.' },
]

const cabecera = 'p-space-sm text-label font-label'
const fila = 'border-width-default border-border-neutral align-top'

const enLista = (o: Record<string, number>) => Object.entries(o).map(([k, n]) => `${k} (${n})`).join(', ')

export function Uso({ datos = metricas as unknown as MetricasDelDS }: { datos?: MetricasDelDS }) {
  const { latest, history } = datos.auditoria
  const global = veredictoDeLetra(latest.global.nota)
  const sinUsar = Object.entries(latest.usoDeComponentes).filter(([, u]) => u.veredicto.startsWith('sin usar'))
  const pantallas = Object.entries(latest.usoPorPantalla)
  const hallazgos = ORDEN.flatMap((g) => latest.lista.filter((h) => h.gravedad === g))

  return (
    <Pagina
      titulo="Uso del design system"
      intro={
        <>
          Cómo se usan en las pantallas los componentes y los tokens. Lo escribe la skill <code>ds-audit</code> en <code>metrics/metrics.json</code>; el informe completo está en <code>docs/auditoria.md</code>. Última auditoría: {verFecha(latest.fecha)}. Esta página no arregla nada: solo cuenta.
        </>
      }
    >
      <Seccion titulo="Notas" intro="Una letra de la A a la F por categoría y una global. Cada nota parte de un porcentaje y resta por cada hallazgo de esa categoría.">
        <Rejilla>
          <Dato
            titulo="Nota global"
            valor={latest.global.nota}
            sobre={`${latest.global.puntos.toLocaleString('es-ES', { maximumFractionDigits: 1 })} puntos`}
            pie={<Badge size="sm" variant={global.variante}>{global.texto}</Badge>}
            explicacion="la media de las cinco notas de abajo (en puntos). Si hay algún hallazgo crítico, la nota global no puede pasar de C. A es de 90 a 100, B de 80 a 89, C de 70 a 79, D de 60 a 69, E de 40 a 59 y F menos de 40."
          />
          {CATEGORIAS.map((c) => {
            const n = latest.categorias[c.id]
            const v = veredictoDeLetra(n.nota)
            return (
              <Dato
                key={c.id}
                titulo={c.titulo}
                valor={n.nota}
                sobre={`${n.puntos.toLocaleString('es-ES', { maximumFractionDigits: 1 })} puntos`}
                pie={<Badge size="sm" variant={v.variante}>{v.texto}</Badge>}
                explicacion={`${c.mide} Hoy: ${n.cuenta}.`}
              />
            )
          })}
        </Rejilla>
        <Card title="Nota global por fecha" headingLevel={3}>
          <Grafico
            titulo="Nota global por fecha, sobre 100"
            resumen={`Hoy ${latest.global.puntos.toLocaleString('es-ES', { maximumFractionDigits: 1 })} puntos, nota ${latest.global.nota}.`}
            series={[{ nombre: 'Nota global', tono: 'brand', puntos: history.map((h) => ({ fecha: h.fecha, valor: h.global })) }]}
            max={100}
            formato={(v) => String(Math.round(v))}
          />
        </Card>
      </Seccion>

      <Seccion titulo="Hallazgos por gravedad" intro="Cada hallazgo se comprobó abriendo el archivo. Los de una pantalla congelada se informan, no se proponen cambiar.">
        <Rejilla>
          {ORDEN.map((g) => (
            <Dato
              key={g}
              titulo={GRAVEDAD[g].texto}
              valor={String(latest.hallazgos[g])}
              sobre={latest.hallazgos[g] === 1 ? 'hallazgo' : 'hallazgos'}
              pie={<Badge size="sm" variant={GRAVEDAD[g].variante}>{GRAVEDAD[g].texto}</Badge>}
              explicacion={`${GRAVEDAD[g].explicacion} Salen de la lista de abajo.`}
            />
          ))}
        </Rejilla>
        <p className="text-caption text-text-neutral-subtle">
          Además, {latest.hallazgos.descartados} candidatos del primer repaso se descartaron al comprobarlos: eran falsos o ya los marca <code>npm run checks</code>.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <caption className="sr-only">Hallazgos de la auditoría, de más a menos graves</caption>
            <thead>
              <tr>
                <th scope="col" className={cabecera}>Id</th>
                <th scope="col" className={cabecera}>Gravedad</th>
                <th scope="col" className={cabecera}>Archivo y línea</th>
                <th scope="col" className={cabecera}>Qué pasa</th>
                <th scope="col" className={cabecera}>Cómo se arreglaría</th>
              </tr>
            </thead>
            <tbody>
              {hallazgos.map((h) => (
                <tr key={h.id} className={fila}>
                  <th scope="row" className="whitespace-nowrap p-space-sm text-label font-label">{h.id}</th>
                  <td className="p-space-sm">
                    <Badge size="sm" variant={GRAVEDAD[h.gravedad].variante}>{GRAVEDAD[h.gravedad].texto}</Badge>
                  </td>
                  <td className="p-space-sm text-body">
                    <code>{h.archivo}:{h.linea}</code>
                    {h.congelada && <span className="text-caption text-text-neutral-subtle"> · pantalla congelada</span>}
                  </td>
                  <td className="p-space-sm text-body">
                    {h.componente && <strong className="font-label">{h.componente}: </strong>}
                    {h.que}
                  </td>
                  <td className="p-space-sm text-body text-text-neutral-subtle">{h.arreglo}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Seccion>

      <Seccion titulo="Uso por pantalla" intro="De los elementos de cada pantalla, cuántos están hechos con componentes del DS y cuántos a mano.">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <caption className="sr-only">Porcentaje de uso del design system en cada pantalla</caption>
            <thead>
              <tr>
                <th scope="col" className={cabecera}>Pantalla</th>
                <th scope="col" className={cabecera}>Con el DS</th>
                <th scope="col" className={cabecera}>A mano</th>
                <th scope="col" className={cabecera}>Total</th>
                <th scope="col" className={cabecera}>% de uso del DS</th>
              </tr>
            </thead>
            <tbody>
              {pantallas.map(([nombre, p]) => (
                <tr key={nombre} className={fila}>
                  <th scope="row" className="p-space-sm text-label font-label">
                    {nombre}
                    {p.congelada && <span className="text-caption text-text-neutral-subtle font-body"> · congelada</span>}
                  </th>
                  <td className="p-space-sm text-body">{p.conDS}</td>
                  <td className="p-space-sm text-body">{p.aMano}</td>
                  <td className="p-space-sm text-body">{p.total}</td>
                  <td className="p-space-sm text-body">{verPorcentaje(p.porcentaje)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="max-w-3xl text-caption text-text-neutral-subtle">
          <strong className="font-label text-text-neutral">Cómo se calcula: </strong>
          elementos del DS ÷ (elementos del DS + elementos hechos a mano con aspecto propio) × 100. No cuentan los contenedores que solo colocan, ni el texto solo para lectores de pantalla, ni los iconos de Tabler.
        </p>
      </Seccion>

      <Seccion titulo="Componentes: dónde se usan" intro="Cada uso cuenta, también cuando un componente va dentro de otro (un Button dentro de un Dialog).">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <caption className="sr-only">Dónde se usa cada componente y cuántas veces</caption>
            <thead>
              <tr>
                <th scope="col" className={cabecera}>Componente</th>
                <th scope="col" className={cabecera}>En pantallas</th>
                <th scope="col" className={cabecera}>Dentro de otros componentes</th>
                <th scope="col" className={cabecera}>Total de usos</th>
                <th scope="col" className={cabecera}>Solo en historias</th>
                <th scope="col" className={cabecera}>Estado</th>
              </tr>
            </thead>
            <tbody>
              {Object.entries(latest.usoDeComponentes).map(([nombre, u]) => {
                const total = Object.values(u.pantallas).reduce((a, b) => a + b, 0) + Object.values(u.anidadoEn).reduce((a, b) => a + b, 0)
                return (
                  <tr key={nombre} className={fila}>
                    <th scope="row" className="p-space-sm text-label font-label">{nombre}</th>
                    <td className="p-space-sm text-body">{Object.keys(u.pantallas).length ? enLista(u.pantallas) : '—'}</td>
                    <td className="p-space-sm text-body">{Object.keys(u.anidadoEn).length ? enLista(u.anidadoEn) : '—'}</td>
                    <td className="p-space-sm text-body">{total}</td>
                    <td className="p-space-sm text-body text-text-neutral-subtle">{u.historias}</td>
                    <td className="p-space-sm">
                      <Badge size="sm" variant={total > 0 ? 'success' : u.scope === 'specific' ? 'info' : 'warning'}>
                        {total > 0 ? 'Usado' : u.scope === 'specific' ? 'Sin usar (específico)' : 'Sin usar (general)'}
                      </Badge>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </Seccion>

      <Seccion titulo="Componentes que no se usan" intro="Si el contrato dice usage.scope «specific», puede ser lo correcto; si dice «general», es un problema.">
        {sinUsar.length === 0 ? (
          <p className="text-body">Todos los componentes se usan en alguna pantalla o dentro de otro componente.</p>
        ) : (
          <Rejilla>
            {sinUsar.map(([nombre, u]) => (
              <Card key={nombre} title={nombre} headingLevel={3}>
                <div className="flex flex-col gap-space-sm">
                  <Badge size="sm" variant={u.scope === 'specific' ? 'info' : 'warning'}>
                    {u.scope === 'specific' ? 'Puede ser correcto' : 'Es un problema'}
                  </Badge>
                  <p className="text-caption text-text-neutral-subtle">
                    <strong className="font-label text-text-neutral">Por qué: </strong>
                    su contrato dice <code>usage.scope: «{u.scope}»</code>. Solo aparece en {u.historias} {u.historias === 1 ? 'historia' : 'historias'}.
                  </p>
                </div>
              </Card>
            ))}
          </Rejilla>
        )}
      </Seccion>

      <Seccion titulo="Lista de fricción" intro="Los componentes con más hallazgos, y por qué fallan. Dice dónde mejorar el design system, no la pantalla.">
        <Rejilla>
          {TIPOS.map((t) => (
            <Dato
              key={t.id}
              titulo={t.id}
              valor={String(latest.friccion.porTipo[t.id])}
              sobre={latest.friccion.porTipo[t.id] === 1 ? 'hallazgo' : 'hallazgos'}
              explicacion={`hallazgos de ese tipo en la lista. ${t.explicacion}`}
            />
          ))}
        </Rejilla>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <caption className="sr-only">Componentes ordenados por número de hallazgos</caption>
            <thead>
              <tr>
                <th scope="col" className={cabecera}>Componente</th>
                <th scope="col" className={cabecera}>Críticos</th>
                <th scope="col" className={cabecera}>Avisos</th>
                <th scope="col" className={cabecera}>Info</th>
                <th scope="col" className={cabecera}>Qué falla</th>
              </tr>
            </thead>
            <tbody>
              {latest.friccion.componentes.map((c) => (
                <tr key={c.componente} className={fila}>
                  <th scope="row" className="p-space-sm text-label font-label">{c.componente}</th>
                  <td className="p-space-sm text-body">{c.critico}</td>
                  <td className="p-space-sm text-body">{c.aviso}</td>
                  <td className="p-space-sm text-body">{c.info}</td>
                  <td className="p-space-sm text-body">
                    {c.hallazgos.length === 0 ? (
                      '—'
                    ) : (
                      <ul className="flex flex-col gap-space-xs">
                        {c.hallazgos.map((id) => {
                          const h = latest.lista.find((x) => x.id === id)
                          return h ? (
                            <li key={id}>
                              <strong className="font-label">{h.tipo}</strong> · {id}: {h.arreglo}
                            </li>
                          ) : null
                        })}
                      </ul>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Seccion>
    </Pagina>
  )
}
