import { Check, Layers, RadioTower, MonitorCheck } from 'lucide-react'
import { Reveal } from './reveal'
import { cn } from '@/lib/utils'

type Status = 'Detectado' | 'Preparando' | 'Listo' | 'Entregado'

const statusStyle: Record<Status, string> = {
  Detectado: 'bg-accent-blue/15 text-accent-blue',
  Preparando: 'bg-warning/15 text-[#b4730a]',
  Listo: 'bg-success/15 text-[#15803d]',
  Entregado: 'bg-muted text-muted-foreground',
}

const lanes: { name: string; cars: { plate: string; status: Status }[] }[] = [
  {
    name: 'Línea 1',
    cars: [
      { plate: 'CHH-482', status: 'Listo' },
      { plate: 'GTO-119', status: 'Preparando' },
      { plate: 'CHH-908', status: 'Detectado' },
    ],
  },
  {
    name: 'Línea 2',
    cars: [
      { plate: 'CHH-205', status: 'Entregado' },
      { plate: 'CHH-733', status: 'Preparando' },
      { plate: 'JAL-540', status: 'Detectado' },
    ],
  },
]

const features = [
  { icon: RadioTower, title: 'Detección en tiempo real', text: 'Identifica vehículos autorizados al llegar a la línea escolar.' },
  { icon: MonitorCheck, title: 'Pantallas operativas', text: 'Múltiples pantallas internas sincronizadas para el personal.' },
  { icon: Layers, title: 'Carriles configurables', text: 'Se adapta a colegios con uno o varios carriles y accesos.' },
]

export function Technology() {
  return (
    <section className="bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-wide text-accent-blue">
              Tecnología
            </p>
            <h2 className="mt-3 text-balance font-heading text-3xl font-bold tracking-tight text-brand sm:text-4xl">
              Tecnología diseñada para la operación diaria de colegios
            </h2>
            <p className="mt-5 text-pretty text-lg leading-relaxed text-muted-foreground">
              STRAF combina software, detección en tiempo real y pantallas operativas para
              coordinar múltiples líneas de entrada y salida. El sistema puede adaptarse a colegios
              con uno o varios carriles, diferentes puntos de entrega y múltiples pantallas
              internas.
            </p>

            <ul className="mt-8 space-y-4">
              {features.map((f) => (
                <li key={f.title} className="flex gap-4">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-blue/10">
                    <f.icon className="h-5 w-5 text-accent-blue" />
                  </span>
                  <div>
                    <h3 className="font-heading text-base font-semibold text-brand">{f.title}</h3>
                    <p className="mt-0.5 text-sm leading-relaxed text-muted-foreground">
                      {f.text}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={150}>
            <div className="rounded-2xl border border-border bg-surface p-5 shadow-lg sm:p-6">
              <div className="mb-4 flex items-center justify-between">
                <span className="font-heading text-sm font-semibold text-brand">
                  Panel de control · Salida
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-success">
                  <span className="h-1.5 w-1.5 rounded-full bg-success" />
                  En vivo
                </span>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {lanes.map((lane) => (
                  <div key={lane.name} className="rounded-xl border border-border bg-card p-4">
                    <div className="mb-3 flex items-center justify-between">
                      <span className="font-heading text-sm font-bold text-brand">
                        {lane.name}
                      </span>
                      <span className="font-mono text-[11px] text-muted-foreground">
                        {lane.cars.length} autos
                      </span>
                    </div>
                    <ul className="space-y-2">
                      {lane.cars.map((car) => (
                        <li
                          key={car.plate}
                          className="flex items-center justify-between rounded-lg bg-surface px-3 py-2"
                        >
                          <span className="font-mono text-xs font-medium text-brand">
                            {car.plate}
                          </span>
                          <span
                            className={cn(
                              'rounded-full px-2 py-0.5 text-[11px] font-semibold',
                              statusStyle[car.status],
                            )}
                          >
                            {car.status}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 rounded-xl border border-border bg-card px-4 py-3">
                {(['Detectado', 'Preparando', 'Listo', 'Entregado'] as Status[]).map((s) => (
                  <span
                    key={s}
                    className="flex items-center gap-1.5 text-[11px] font-medium text-muted-foreground"
                  >
                    <span
                      className={cn(
                        'h-2 w-2 rounded-full',
                        s === 'Detectado' && 'bg-accent-blue',
                        s === 'Preparando' && 'bg-warning',
                        s === 'Listo' && 'bg-success',
                        s === 'Entregado' && 'bg-muted-foreground',
                      )}
                    />
                    {s}
                  </span>
                ))}
              </div>

              <p className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
                <Check className="h-3.5 w-3.5 text-success" />
                Fácil de usar para todo el equipo operativo.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
