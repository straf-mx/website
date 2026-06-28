import { MapPin, Mail } from 'lucide-react'
import { StrafLogo } from './logo'

const links = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Cómo funciona', href: '#como-funciona' },
  { label: 'Beneficios', href: '#beneficios' },
  { label: 'Contacto', href: '#demo' },
]

export function SiteFooter() {
  return (
    <footer className="bg-brand-deep">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-sm">
            <StrafLogo light />
            <p className="mt-4 leading-relaxed text-white/65">
              Automatización para tráfico escolar.
            </p>
            <p className="mt-4 flex items-center gap-2 text-sm text-white/55">
              <MapPin className="h-4 w-4 text-accent-blue" />
              Chihuahua, México
            </p>
          </div>

          <div className="flex flex-col gap-8 sm:flex-row sm:gap-16">
            <nav aria-label="Pie de página">
              <h3 className="font-heading text-sm font-semibold text-white">Navegación</h3>
              <ul className="mt-4 space-y-3">
                {links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-sm text-white/65 transition-colors hover:text-accent-blue"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <h3 className="font-heading text-sm font-semibold text-white">Contacto</h3>
              <a
                href="#demo"
                className="mt-4 inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-primary px-5 text-sm font-semibold text-primary-foreground transition-all hover:-translate-y-0.5 hover:bg-[#0098d1]"
              >
                <Mail className="h-4 w-4" />
                Solicitar demo
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-white/10 pt-6 text-sm text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} STRAF. Todos los derechos reservados.</p>
          <p>Automatización de tráfico escolar · Chihuahua, México</p>
        </div>
      </div>
    </footer>
  )
}
