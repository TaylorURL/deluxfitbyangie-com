import { forwardRef } from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva } from 'class-variance-authority'
import { cn } from '../../utils/classes/ClassNameUtility'

/**
 * Every button is a pill. The filled button darkens on hover; lightening a
 * solid color looks like it is fading out. Heights come from the shared control
 * tokens, so a button lines up with the field beside it. `asChild` styles an
 * anchor (e.g. a Stripe checkout link) as a Button.
 */
const buttonVariants = cva(
  [
    'group relative inline-flex select-none items-center justify-center gap-2 whitespace-nowrap rounded-df-full text-center font-700 uppercase tracking-[0.08em]',
    'transition-[background-color,color,border-color,box-shadow,transform] duration-df-fast ease-df-out',
    'disabled:pointer-events-none disabled:opacity-45',
  ].join(' '),
  {
    variants: {
      variant: {
        primary:
          'border border-df-accent-deep bg-df-accent bg-df-accent-gradient text-df-on-accent shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_1px_1px_var(--df-shadow-ambient),0_8px_20px_-8px_rgba(225,29,42,0.55)] hover:bg-df-accent-gradient-hover hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_1px_1px_var(--df-shadow-ambient),0_10px_24px_-8px_rgba(225,29,42,0.7)]',
        secondary:
          'border border-df-border-strong bg-df-surface-2 text-df-text shadow-[inset_0_1px_0_var(--df-edge-light),0_1px_2px_var(--df-shadow-ambient)] hover:border-df-border-hover hover:bg-df-surface-3',
        outline:
          'border border-df-accent bg-transparent text-df-accent-bright hover:bg-df-accent-soft',
        ghost:
          'border border-transparent text-df-text-muted hover:bg-df-surface-2 hover:text-df-text',
        danger:
          'border border-df-danger bg-df-danger-soft text-df-danger shadow-df-key-soft hover:bg-df-danger hover:text-df-on-accent',
      },
      size: {
        sm: 'h-df-control-sm px-4 text-[11px]',
        md: 'h-df-control px-6 text-[12px]',
        lg: 'h-df-control-lg px-8 text-[13px]',
      },
      block: { true: 'w-full', false: '' },
    },
    defaultVariants: { variant: 'primary', size: 'md', block: false },
  }
)

export const Button = forwardRef(function Button(
  { className, variant, size, block, asChild = false, type, children, ...props },
  ref
) {
  const Comp = asChild ? Slot : 'button'
  return (
    <Comp
      ref={ref}
      className={cn(buttonVariants({ variant, size, block, className }))}
      type={asChild ? undefined : (type ?? 'button')}
      {...props}
    >
      {children}
    </Comp>
  )
})

export { buttonVariants }
