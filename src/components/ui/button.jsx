import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium tracking-wide transition-all duration-300 ease-bio will-change-motion focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 min-h-[44px]',
  {
    variants: {
      variant: {
        default:
          'bg-primary text-primary-foreground rounded-lg px-8 py-3 [@media(hover:hover)]:hover:bg-accent [@media(hover:hover)]:hover:-translate-y-px',
        outline:
          'border border-border bg-transparent text-foreground rounded-lg px-8 py-3 [@media(hover:hover)]:hover:bg-secondary [@media(hover:hover)]:hover:border-primary',
        ghost:
          'bg-transparent text-foreground rounded-lg px-4 py-2 [@media(hover:hover)]:hover:bg-secondary',
        link:
          'text-primary underline-offset-4 [@media(hover:hover)]:hover:underline p-0 h-auto',
        terracotta:
          'bg-accent text-accent-foreground rounded-lg px-8 py-3 [@media(hover:hover)]:hover:bg-primary [@media(hover:hover)]:hover:-translate-y-px',
      },
      size: {
        default: 'text-sm',
        sm:      'text-xs px-5 py-2 min-h-[36px]',
        lg:      'text-base px-10 py-4 min-h-[52px]',
        icon:    'h-11 w-11 p-0 rounded-lg',
      },
    },
    defaultVariants: {
      variant: 'default',
      size:    'default',
    },
  },
)

const Button = React.forwardRef(({ className, variant, size, asChild = false, ...props }, ref) => {
  const Comp = asChild ? Slot : 'button'
  return (
    <Comp ref={ref} className={cn(buttonVariants({ variant, size, className }))} {...props} />
  )
})
Button.displayName = 'Button'

export { Button, buttonVariants }
