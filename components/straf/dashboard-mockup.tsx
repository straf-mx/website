import { Car, Clock, ShieldCheck, Users } from 'lucide-react'
import { cn } from '@/lib/utils'

type Status = 'detected' | 'preparing' | 'ready' | 'delivered'

const statusConfig: Record<Status, { label: string; dot: string; chip: string }> = {
  detected: {
    label: 'Detectado',
    dot: 'bg-accent-blue',
    chip: 'bg-accent-blue/10 text-[#0a7fb0]',
  },
  preparing: {
    label: 'Preparando',
    dot: 'bg-warning',
    chip: 'bg-warning/10 text-[#b4730a]',
  },
  ready: {
    label: 'Listo',
    dot: 'bg-success',
    chip: 'bg-success/10 text-[#15803d]',
  },
  delivered: {
    label: 'Entregado',
    dot: 'bg-muted-foreground',
    chip: 'bg-muted text-muted-foreground',
  },
}

interface Row {
  lane: string
  plate: string
  student: string
  grade: string
  status: Status
}

const rows: Row[] = [
  { lane: 'L1', plate: 'CHH-482', student: 'Mariana Ríos', grade: '4° A', status: 'ready' },
  { lane: 'L1', plate: 'GTO-119', student: 'Diego Salas', grade: '2° B', status: 'preparing' },
  { lane: 'L2', plate: 'CHH-733', student: 'Sofía Mena', grade: '6° A', status: 'detected' },
  { lane: 'L2', plate: 'CHH-205', student: 'Iker Fuentes', grade: '1° C', status: 'delivered' },
]

function StatusPill({ status }: { status: Status }) {
  const c = statusConfig[status]
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold',
        c.chip,
      )}
    >
      <span className={cn('h-1.5 w-1.5 rounded-full', c.dot)} />
      {c.label}
    </span>
  )
}

export function DashboardMockup({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        'overflow-hidden rounded-2xl border border-white/10 bg-brand-deep shadow-2xl shadow-brand/30',
        className,
      )}
    >
      {/* top bar */}
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-success" />
          <span className="text-sm font-semibold text-white">Línea escolar · En vivo</span>
        </div>
        <span className="font-mono text-xs text-white/50">07:48 AM</span>
      </div>

      {/* metrics */}
      <div className="grid grid-cols-3 gap-3 px-5 py-4">
        {[
          { icon: Car, label: 'Vehículos', value: '12', tint: 'text-accent-blue' },
          { icon: Users, label: 'Alumnos listos', value: '08', tint: 'text-success' },
          { icon: Clock, label: 'Espera prom.', value: '1:20', tint: 'text-warning' },
        ].map((m) => (
          <div key={m.label} className="rounded-xl border border-white/10 bg-white/[0.04] p-3">
            <m.icon className={cn('mb-2 h-4 w-4', m.tint)} />
            <p className="font-heading text-lg font-bold leading-none text-white">{m.value}</p>
            <p className="mt-1 text-[11px] text-white/55">{m.label}</p>
          </div>
        ))}
      </div>

      {/* queue table */}
      <div className="px-5 pb-5">
        <div className="overflow-hidden rounded-xl border border-white/10">
          <div className="grid grid-cols-[auto_1fr_auto] items-center gap-3 bg-white/[0.04] px-4 py-2.5 text-[11px] font-semibold uppercase tracking-wide text-white/45">
            <span>Carril</span>
            <span>Alumno</span>
            <span>Estado</span>
          </div>
          <ul className="divide-y divide-white/5">
            {rows.map((row) => (
              <li
                key={row.plate}
                className="grid grid-cols-[auto_1fr_auto] items-center gap-3 px-4 py-3"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-blue/15 font-mono text-xs font-bold text-accent-blue">
                  {row.lane}
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-sm font-medium text-white">
                    {row.student}
                  </span>
                  <span className="block truncate text-xs text-white/45">
                    {row.grade} · {row.plate}
                  </span>
                </span>
                <StatusPill status={row.status} />
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-4 flex items-center gap-2 rounded-xl border border-success/30 bg-success/10 px-4 py-3">
          <ShieldCheck className="h-4 w-4 shrink-0 text-success" />
          <p className="text-xs text-white/80">
            <span className="font-semibold text-white">Mariana Ríos</span> lista para entrega
            segura en Carril 1.
          </p>
        </div>
      </div>
    </div>
  )
}
