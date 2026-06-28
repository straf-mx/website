import { ArrowRight, MapPin, PlayCircle } from 'lucide-react'
import { DashboardMockup } from './dashboard-mockup'
import { Reveal } from './reveal'

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-brand pt-28 pb-20 lg:pt-36 lg:pb-28"
    >
      {/* subtle tech grid + glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(0,174,239,0.25) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,174,239,0.25) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
          maskImage: 'radial-gradient(ellipse 80% 70% at 50% 0%, black, transparent)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-0 h-96 w-96 rounded-full bg-accent-blue/20 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-8 lg:px-8">
        <div>
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-white/80">
              <span className="h-1.5 w-1.5 rounded-full bg-success" />
              Coordinación en tiempo real para colegios
            </span>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="mt-6 text-balance font-heading text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Automatiza el tráfico escolar de tu colegio
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-white/70">
              STRAF agiliza la entrega de alumnos con detección en tiempo real, pantallas
              operativas y un flujo diseñado para reducir filas, mejorar la seguridad y ordenar la
              salida escolar.
            </p>
          </Reveal>

          <Reveal delay={240}>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#demo"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-lg shadow-accent-blue/25 transition-all hover:-translate-y-0.5 hover:bg-[#0098d1]"
              >
                Solicitar demo
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#como-funciona"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 text-sm font-semibold text-white transition-all hover:bg-white/10"
              >
                <PlayCircle className="h-4 w-4" />
                Ver cómo funciona
              </a>
            </div>
          </Reveal>

          <Reveal delay={320}>
            <p className="mt-8 flex items-center gap-2 text-sm text-white/55">
              <MapPin className="h-4 w-4 text-accent-blue" />
              Diseñado en Chihuahua para escuelas que buscan una operación más rápida, segura y
              profesional.
            </p>
          </Reveal>
        </div>

        <Reveal delay={200} className="lg:pl-6">
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-accent-blue/10 to-transparent blur-2xl"
            />
            <DashboardMockup className="relative" />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
