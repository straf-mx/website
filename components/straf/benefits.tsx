import {
  Clock,
  ShieldCheck,
  TrafficCone,
  Users,
  ClipboardCheck,
  Smile,
} from 'lucide-react'
import { Reveal } from './reveal'

const benefits = [
  { icon: Clock, title: 'Reduce tiempos de espera', text: 'Las familias pasan menos tiempo en fila gracias a la preparación anticipada.' },
  { icon: ShieldCheck, title: 'Mejora la seguridad de alumnos', text: 'Entregas controladas y verificadas en cada punto de la línea escolar.' },
  { icon: TrafficCone, title: 'Ordena el flujo vehicular', text: 'Coordina múltiples carriles para mantener el tráfico en movimiento.' },
  { icon: Users, title: 'Disminuye la carga del personal', text: 'El equipo opera con información clara en lugar de radios y listas.' },
  { icon: ClipboardCheck, title: 'Elimina procesos manuales', text: 'Adiós a listas impresas: todo el flujo queda digitalizado y trazable.' },
  { icon: Smile, title: 'Mejora la experiencia de padres', text: 'Una salida predecible, rápida y segura para toda la comunidad escolar.' },
]

export function Benefits() {
  return (
    <section id="beneficios" className="bg-surface py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-accent-blue">
            Beneficios
          </p>
          <h2 className="mt-3 text-balance font-heading text-3xl font-bold tracking-tight text-brand sm:text-4xl">
            Más orden para la escuela. Menos espera para las familias.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((b, i) => (
            <Reveal key={b.title} delay={(i % 3) * 100}>
              <article className="flex h-full gap-4 rounded-2xl border border-border bg-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-blue/10">
                  <b.icon className="h-5 w-5 text-accent-blue" />
                </span>
                <div>
                  <h3 className="font-heading text-base font-semibold text-brand">{b.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{b.text}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
