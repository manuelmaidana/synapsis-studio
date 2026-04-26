import { cva } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center rounded-md px-3 py-1 text-xs font-medium tracking-wider uppercase transition-colors',
  {
    variants: {
      variant: {
        default:    'bg-secondary text-secondary-foreground border border-border/50',
        primary:    'bg-primary/10 text-primary border border-primary/20',
        accent:     'bg-accent/10 text-accent border border-accent/20',
        sage:       'bg-sage/10 text-sage border border-sage/20',
        outline:    'border border-border text-muted-foreground',
      },
    },
    defaultVariants: { variant: 'default' },
  },
)

function Badge({ className, variant, ...props }) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />
}

export { Badge, badgeVariants }
