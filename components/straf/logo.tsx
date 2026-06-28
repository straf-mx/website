import Image from 'next/image'
import { cn } from '@/lib/utils'

export function StrafLogo({
  className,
  light = false,
}: {
  className?: string
  light?: boolean
}) {
  return (
    <Image
      src={light ? '/images/straf-logo-white.png' : '/images/straf-logo.png'}
      alt="STRAF — Smart School Traffic"
      width={1600}
      height={470}
      priority
      className={cn('h-9 w-auto', className)}
    />
  )
}
