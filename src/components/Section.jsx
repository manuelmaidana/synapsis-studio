import { cn } from '@/lib/utils'

export function Section({ id, className, children, ...props }) {
  return (
    <section
      id={id}
      className={cn('section-padding', className)}
      {...props}
    >
      {children}
    </section>
  )
}
