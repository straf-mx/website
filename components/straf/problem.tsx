import { AlertTriangle, MessageSquareWarning, Timer } from 'lucide-react'
import { Reveal } from './reveal'

const cards = [
  {
    icon: Timer,
    title: 'Filas largas de autos',
    text: 'El tráfico se acumula en la entrada y salida, generando demoras y congestión vial frente al colegio.',
  },
  {
    icon: MessageSquareWarning,
    title: 'Comunicación desorganizada',
    text: 'Radios, llamadas y listas impresas hacen lento y propenso a errores el aviso entre personal y familias.',
  },
  {
    icon: AlertTriangle,
    title: 'Riesgo en zonas de ascenso',
    text: 'El movimiento manual de alumnos en puntos de descenso aumenta el riesgo y dificulta el control.',
  },
]

export function Problem() {
  return (
    <section id="problema" className="bg-surface py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-accent-blue">
            El problema
          </p>
          <h2 className="mt-3 text-balance font-heading text-3xl font-bold tracking-tight text-brand sm:text-4xl">
            La salida escolar no tiene por qué ser un caos
          </h2>
          <p className="mt-5 text-pretty text-lg leading-relaxed text-muted-foreground">
            Filas largas, llamadas, radios, listas impresas y comunicación manual hacen que la
            entrega de alumnos sea lenta, estresante y propensa a errores. STRAF transforma ese
            proceso en un flujo automatizado y visible para todo el personal escolar.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {cards.map((card, i) => (
            <Reveal key={card.title} delay={i * 100}>
              <article className="h-full rounded-2xl border border-border bg-card p-7 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-warning/10">
                  <card.icon className="h-6 w-6 text-warning" />
                </span>
                <h3 className="mt-5 font-heading text-lg font-semibold text-brand">
                  {card.title}
                </h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{card.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
