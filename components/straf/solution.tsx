import { Car, Cpu, Monitor, UserCheck, ShieldCheck, ChevronRight } from 'lucide-react'
import { Reveal } from './reveal'

const steps = [
  { icon: Car, label: 'Vehículo detectado', tint: 'text-accent-blue', bg: 'bg-accent-blue/10' },
  { icon: Cpu, label: 'Sistema STRAF', tint: 'text-accent-blue', bg: 'bg-accent-blue/10' },
  { icon: Monitor, label: 'Pantalla del personal', tint: 'text-warning', bg: 'bg-warning/10' },
  { icon: UserCheck, label: 'Alumno listo', tint: 'text-success', bg: 'bg-success/10' },
  { icon: ShieldCheck, label: 'Entrega segura', tint: 'text-success', bg: 'bg-success/10' },
]

export function Solution() {
  return (
    <section className="bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-accent-blue">
            La solución
          </p>
          <h2 className="mt-3 text-balance font-heading text-3xl font-bold tracking-tight text-brand sm:text-4xl">
            STRAF coordina la entrega de alumnos en tiempo real
          </h2>
          <p className="mt-5 text-pretty text-lg leading-relaxed text-muted-foreground">
            Cuando un vehículo autorizado llega al colegio, STRAF identifica la llegada, asocia el
            vehículo con el alumno y muestra la información al personal para preparar la entrega
            antes de que el auto llegue al punto final.
          </p>
        </Reveal>

        <Reveal delay={120} className="mt-14">
          <div className="rounded-2xl border border-border bg-surface p-6 sm:p-10">
            <ol className="flex flex-col items-stretch gap-3 lg:flex-row lg:items-center lg:justify-between">
              {steps.map((step, i) => (
                <li key={step.label} className="contents">
                  <div className="flex flex-1 items-center gap-4 rounded-xl border border-border bg-card p-4 lg:flex-col lg:gap-3 lg:p-5 lg:text-center">
                    <span
                      className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${step.bg}`}
                    >
                      <step.icon className={`h-6 w-6 ${step.tint}`} />
                    </span>
                    <span className="font-heading text-sm font-semibold text-brand">
                      {step.label}
                    </span>
                  </div>
                  {i < steps.length - 1 && (
                    <ChevronRight
                      aria-hidden="true"
                      className="mx-auto h-5 w-5 shrink-0 rotate-90 text-accent-blue lg:rotate-0"
                    />
                  )}
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
