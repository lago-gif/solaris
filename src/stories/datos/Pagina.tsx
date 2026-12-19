import type { ReactNode } from 'react'

/** Marco común de las páginas de Datos: <main>, título, introducción y secciones con su encabezado. */
export function Pagina({ titulo, intro, children }: { titulo: string; intro: ReactNode; children: ReactNode }) {
  return (
    <main className="flex flex-col gap-space-2xl bg-background-neutral p-space-xl font-sans text-text-neutral">
      <header className="flex max-w-3xl flex-col gap-space-sm">
        <h1 className="text-heading font-heading text-text-neutral">{titulo}</h1>
        <p className="text-body text-text-neutral-subtle">{intro}</p>
      </header>
      {children}
    </main>
  )
}

export function Seccion({ titulo, intro, children }: { titulo: string; intro?: ReactNode; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-space-md">
      <h2 className="text-title font-title text-text-neutral">{titulo}</h2>
      {intro && <p className="max-w-3xl text-body text-text-neutral-subtle">{intro}</p>}
      {children}
    </section>
  )
}

/** Rejilla de tarjetas que se adapta al ancho. */
export function Rejilla({ children }: { children: ReactNode }) {
  return <div className="grid grid-cols-1 gap-space-md md:grid-cols-2 xl:grid-cols-3">{children}</div>
}
