import { forwardRef } from 'react'
import { ChevronDown } from 'lucide-react'
import { cva } from 'class-variance-authority'
import { cn } from '../../utils/classes/ClassNameUtility'
import { FIELD_EDGE, FIELD_HEIGHT, FIELD_SURFACE } from '../../constants/fields/FieldConstants'

/**
 * The browser's own select with this system's chevron. It keeps the native
 * option list, which works with keyboards and screen readers and never opens
 * off the bottom of a scrolling panel.
 */
const selectVariants = cva([FIELD_SURFACE, 'appearance-none pl-3.5 pr-11'].join(' '), {
  variants: { size: FIELD_HEIGHT, invalid: FIELD_EDGE },
  defaultVariants: { size: 'md', invalid: false },
})

/**
 * Options come either from the `options` array — plain strings, or
 * `{ value, label }` pairs — or from `<option>` children. A `placeholder` adds
 * a disabled first option and selects it, which is the only way a native
 * select can show prompt text.
 */
export const Select = forwardRef(function Select(
  { className, size, invalid, placeholder, options, value, defaultValue, children, ...props },
  ref
) {
  const showPlaceholder = Boolean(placeholder)
  return (
    <div className="relative">
      <select
        ref={ref}
        aria-invalid={invalid || undefined}
        defaultValue={
          value === undefined && defaultValue === undefined && showPlaceholder ? '' : defaultValue
        }
        value={value}
        className={cn(selectVariants({ size, invalid, className }))}
        {...props}
      >
        {showPlaceholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {Array.isArray(options)
          ? options.map(option =>
              typeof option === 'string' ? (
                <option key={option} value={option}>
                  {option}
                </option>
              ) : (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              )
            )
          : children}
      </select>
      <ChevronDown
        aria-hidden="true"
        className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-df-text-muted"
      />
    </div>
  )
})

export { selectVariants }
