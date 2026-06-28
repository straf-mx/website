import { cn } from '@/lib/utils'

export function StrafLogo({
  className,
  light = false,
}: {
  className?: string
  light?: boolean
}) {
  return (
    <span className={cn('flex items-center gap-2.5', className)}>
      <span
        aria-hidden="true"
        className="relative flex h-9 w-9 items-center justify-center rounded-lg bg-brand"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
          {/* flow lines */}
          <path
            d="M3 8h7M3 16h11"
            stroke="#00AEEF"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="14" cy="8" r="2.4" fill="#00AEEF" />
          <circle cx="18" cy="16" r="2.4" fill="#22C55E" />
        </svg>
      </span>
      <span
        className={cn(
          'font-heading text-xl font-bold tracking-tight',
          light ? 'text-white' : 'text-brand',
        )}
      >
        STRAF
      </span>
    </span>
  )
}
