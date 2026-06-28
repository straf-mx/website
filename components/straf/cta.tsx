'use client'

import { useActionState } from 'react'
import { useFormStatus } from 'react-dom'
import { AlertCircle, ArrowRight, CheckCircle2, Loader2, Phone } from 'lucide-react'
import { sendDemoRequest, type DemoRequestState } from '@/app/actions/send-demo-request'

const initialState: DemoRequestState = { success: false, error: null }

export function CTA() {
  const [state, formAction] = useActionState(sendDemoRequest, initialState)
  const submitted = state.success

  return (
    <section id="demo" className="bg-brand py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl border border-white/10 bg-brand-deep">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="relative p-8 sm:p-12">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 -left-10 h-64 w-64 rounded-full bg-accent-blue/20 blur-3xl"
              />
              <div className="relative">
                <h2 className="text-balance font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  Haz que la salida escolar de tu colegio sea más rápida y segura
                </h2>
                <p className="mt-5 text-pretty text-lg leading-relaxed text-white/70">
                  Agenda una demostración y conoce cómo STRAF puede ayudarte a reducir filas,
                  ordenar la operación y mejorar la experiencia de las familias.
                </p>
                <a
                  href="tel:+526140000000"
                  className="mt-8 inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 text-sm font-semibold text-white transition-all hover:bg-white/10"
                >
                  <Phone className="h-4 w-4" />
                  Hablar con un asesor
                </a>
              </div>
            </div>

            <div className="border-t border-white/10 bg-white/[0.03] p-8 sm:p-12 lg:border-t-0 lg:border-l">
              {submitted ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <CheckCircle2 className="h-14 w-14 text-success" />
                  <h3 className="mt-4 font-heading text-xl font-semibold text-white">
                    ¡Gracias! Te contactaremos pronto
                  </h3>
                  <p className="mt-2 text-white/65">
                    Un asesor de STRAF se comunicará contigo para coordinar tu demostración.
                  </p>
                </div>
              ) : (
                <form action={formAction} className="space-y-4">
                  <h3 className="font-heading text-lg font-semibold text-white">
                    Solicitar demo
                  </h3>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field label="Nombre" name="nombre" placeholder="Tu nombre" />
                    <Field label="Colegio" name="colegio" placeholder="Nombre del colegio" />
                  </div>
                  <Field
                    label="Correo"
                    name="correo"
                    type="email"
                    placeholder="correo@colegio.mx"
                  />
                  <Field label="Teléfono" name="telefono" type="tel" placeholder="614 000 0000" />
                  {state.error ? (
                    <p className="flex items-center gap-2 text-sm text-warning" role="alert">
                      <AlertCircle className="h-4 w-4 shrink-0" />
                      {state.error}
                    </p>
                  ) : null}
                  <SubmitButton />
                  <p className="text-center text-xs text-white/45">
                    Sin compromiso · Respuesta en menos de 24 horas
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function SubmitButton() {
  const { pending } = useFormStatus()
  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary text-sm font-semibold text-primary-foreground shadow-lg shadow-accent-blue/25 transition-all hover:-translate-y-0.5 hover:bg-[#0098d1] disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0"
    >
      {pending ? (
        <>
          <Loader2 className="h-4 w-4 animate-spin" />
          Enviando...
        </>
      ) : (
        <>
          Solicitar demo
          <ArrowRight className="h-4 w-4" />
        </>
      )}
    </button>
  )
}

function Field({
  label,
  name,
  type = 'text',
  placeholder,
}: {
  label: string
  name: string
  type?: string
  placeholder?: string
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-white/80">{label}</span>
      <input
        required
        type={type}
        name={name}
        placeholder={placeholder}
        className="h-11 w-full rounded-xl border border-white/15 bg-white/5 px-4 text-sm text-white placeholder:text-white/35 outline-none transition-colors focus:border-accent-blue focus:ring-2 focus:ring-accent-blue/30"
      />
    </label>
  )
}
