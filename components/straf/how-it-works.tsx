import { Radar, Link2, MonitorSmartphone, Gauge } from 'lucide-react'
import { Reveal } from './reveal'

const steps = [
  {
    n: '01',
    icon: Radar,
    title: 'Detecta la llegada',
    text: 'El sistema identifica cuando un padre de familia o vehículo autorizado llega a la línea escolar.',
  },
  {
    n: '02',
    icon: Link2,
    title: 'Asocia al alumno',
    text: 'STRAF relaciona automáticamente la llegada con el alumno o familia correspondiente.',
  },
  {
    n: '03',
    icon: MonitorSmartphone,
    title: 'Notifica al personal',
    text: 'La información aparece en pantallas internas para que el equipo prepare al alumno.',
  },
  {
    n: '04',
    icon: Gauge,
    title: 'Agiliza la entrega',
    text: 'El alumno llega listo al punto de entrega, reduciendo tiempos de espera y mejorando el flujo vehicular.',
  },
]

export function HowItWorks() {
  return (
    <section id="como-funciona" className="bg-brand py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-accent-blue">
            Cómo funciona
          </p>
          <h2 className="mt-3 text-balance font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Cuatro pasos para una salida ordenada
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <Reveal key={step.n} delay={i * 100}>
              <article className="relative h-full rounded-2xl border border-white/10 bg-white/[0.04] p-7 transition-all hover:-translate-y-1 hover:bg-white/[0.07]">
                <span className="font-heading text-sm font-bold text-accent-blue">{step.n}</span>
                <span className="mt-4 flex h-12 w-12 items-center justify-center rounded-xl bg-accent-blue/15">
                  <step.icon className="h-6 w-6 text-accent-blue" />
                </span>
                <h3 className="mt-5 font-heading text-lg font-semibold text-white">
                  {step.title}
                </h3>
                <p className="mt-2 leading-relaxed text-white/65">{step.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
