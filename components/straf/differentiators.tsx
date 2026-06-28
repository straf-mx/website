import { School, Activity, ShieldCheck } from 'lucide-react'
import { Reveal } from './reveal'

const items = [
  {
    icon: School,
    title: 'Diseñado para escuelas',
    text: 'Enfocado específicamente en la entrega escolar, no en un control de acceso genérico.',
  },
  {
    icon: Activity,
    title: 'Operación en tiempo real',
    text: 'Coordina el flujo completo entre vehículos, alumnos y personal mientras sucede.',
  },
  {
    icon: ShieldCheck,
    title: 'Enfoque en seguridad y movilidad',
    text: 'Cada entrega es ordenada, verificada y pensada para reducir riesgos.',
  },
]

export function Differentiators() {
  return (
    <section className="bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-accent-blue">
            Diferenciadores
          </p>
          <h2 className="mt-3 text-balance font-heading text-3xl font-bold tracking-tight text-brand sm:text-4xl">
            No es sólo control de acceso. Es automatización de tráfico escolar.
          </h2>
          <p className="mt-5 text-pretty text-lg leading-relaxed text-muted-foreground">
            A diferencia de soluciones genéricas, STRAF está enfocado específicamente en la entrega
            escolar. Su objetivo no es únicamente registrar entradas, sino coordinar en tiempo real
            el flujo completo entre vehículos, alumnos y personal escolar.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {items.map((item, i) => (
            <Reveal key={item.title} delay={i * 100}>
              <article className="h-full rounded-2xl border border-border bg-card p-8 text-center shadow-sm transition-all hover:-translate-y-1 hover:shadow-md">
                <span className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-accent-blue/10">
                  <item.icon className="h-7 w-7 text-accent-blue" />
                </span>
                <h3 className="mt-5 font-heading text-lg font-semibold text-brand">
                  {item.title}
                </h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{item.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
