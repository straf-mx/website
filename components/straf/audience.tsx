import {
  Building2,
  SplitSquareHorizontal,
  CarFront,
  ShieldCheck,
  BarChart3,
} from 'lucide-react'
import { Reveal } from './reveal'

const items = [
  { icon: Building2, label: 'Colegios privados' },
  { icon: SplitSquareHorizontal, label: 'Campus con varios carriles' },
  { icon: CarFront, label: 'Escuelas con filas largas' },
  { icon: ShieldCheck, label: 'Instituciones que buscan mejorar seguridad' },
  { icon: BarChart3, label: 'Administradores que quieren medir y optimizar su operación' },
]

export function Audience() {
  return (
    <section className="bg-surface py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-accent-blue">
            Público objetivo
          </p>
          <h2 className="mt-3 text-balance font-heading text-3xl font-bold tracking-tight text-brand sm:text-4xl">
            Ideal para colegios con alto flujo vehicular
          </h2>
          <p className="mt-5 text-pretty text-lg leading-relaxed text-muted-foreground">
            STRAF está diseñado para instituciones educativas que enfrentan congestión en horarios
            de entrada y salida, especialmente colegios con alto volumen de alumnos, múltiples
            accesos o procesos manuales de entrega.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, i) => (
            <Reveal key={item.label} delay={(i % 3) * 90}>
              <div className="flex h-full items-center gap-4 rounded-2xl border border-border bg-card p-5 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand">
                  <item.icon className="h-5 w-5 text-accent-blue" />
                </span>
                <span className="font-medium text-brand">{item.label}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
