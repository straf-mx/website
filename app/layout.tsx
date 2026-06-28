import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import type { Metadata, Viewport } from 'next'
import { Sora, Inter, Geist_Mono } from 'next/font/google'
import './globals.css'

const sora = Sora({
  variable: '--font-sora',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
})
const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  weight: ['400', '500', '600'],
})
const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'STRAF | Automatización de tráfico escolar',
  description:
    'STRAF ayuda a colegios a automatizar la entrega de alumnos, reducir filas y mejorar la seguridad en horarios de entrada y salida escolar.',
  generator: 'v0.app',
  keywords: [
    'tráfico escolar',
    'salida escolar',
    'entrega de alumnos',
    'automatización escolar',
    'software para colegios',
    'seguridad escolar',
    'control de salida escolar',
    'movilidad escolar',
    'colegios en Chihuahua',
  ],
  openGraph: {
    title: 'STRAF | Automatización de tráfico escolar',
    description:
      'Automatiza la entrega de alumnos con detección en tiempo real, pantallas operativas y un flujo diseñado para reducir filas y mejorar la seguridad.',
    locale: 'es_MX',
    type: 'website',
  },
}

export const viewport: Viewport = {
  themeColor: '#0b1f3a',
  colorScheme: 'light',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="es"
      className={`light ${sora.variable} ${inter.variable} ${geistMono.variable} bg-background`}
    >
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
        <SpeedInsights />
      </body>
    </html>
  )
}
