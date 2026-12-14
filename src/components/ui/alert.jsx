import { cva } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const alertVariants = cva('w-full rounded-lg border px-4 py-3 text-sm', {
  variants: {
    variant: {
      default: 'border-border bg-muted text-foreground',
      destructive: 'border-destructive/30 bg-destructive/5 text-destructive',
      success: 'border-success/30 bg-success/5 text-success',
    },
  },
  defaultVariants: { variant: 'default' },
})

export function Alert({ className, variant, ...props }) {
  return <div role="alert" className={cn(alertVariants({ variant }), className)} {...props} />
}
