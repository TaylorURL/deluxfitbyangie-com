import { forwardRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { cn } from '../../utils/classes/ClassNameUtility'

// Use `onMount` above the fold: waiting for a scroll observer would paint the first screen empty.
// `fade={false}` keeps it visible the whole time, so it still counts as the page's largest paint.
export const Reveal = forwardRef(function Reveal(
  {
    className,
    children,
    delay = 0,
    y = 24,
    as = 'div',
    once = true,
    amount = 0.3,
    onMount = false,
    fade = true,
    ...props
  },
  ref
) {
  const prefersReducedMotion = useReducedMotion()
  const MotionTag = motion[as] ?? motion.div

  if (prefersReducedMotion) {
    const Tag = as
    return (
      <Tag ref={ref} className={className} {...props}>
        {children}
      </Tag>
    )
  }

  const from = fade ? { opacity: 0, y } : { y }
  const to = fade ? { opacity: 1, y: 0 } : { y: 0 }

  return (
    <MotionTag
      ref={ref}
      className={cn(className)}
      initial={from}
      {...(onMount ? { animate: to } : { whileInView: to, viewport: { once, amount } })}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay }}
      {...props}
    >
      {children}
    </MotionTag>
  )
})
