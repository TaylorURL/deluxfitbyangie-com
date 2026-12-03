import { cloneElement, forwardRef, isValidElement, useId } from 'react'
import { AlertCircle } from 'lucide-react'
import { cn } from '../../utils/classes/ClassNameUtility'
import { MicroLabel } from '../typography/MicroLabel'

/**
 * Label, control, message. The label is always shown, because a placeholder
 * used as a label disappears once there is content. An error shows a marker and
 * a sentence, not just a red edge, since the site's accent is already red.
 *
 * @param {object} props
 * @param {string} props.label
 * @param {string} [props.helper]
 * @param {string} [props.error] - when set, overrides helper and marks invalid
 * @param {boolean} [props.optional] - marks the field as safe to leave empty
 * @param {string} [props.optionalLabel] - the word that marking is set in
 * @param {React.ReactNode} [props.action] - a control aligned with the label
 * @param {React.ReactElement} props.children - the control (e.g. <Input />)
 */
export const Field = forwardRef(function Field(
  {
    className,
    label,
    helper,
    error,
    optional,
    optionalLabel = 'Optional',
    action,
    htmlFor,
    children,
    ...props
  },
  ref
) {
  const generatedId = useId()
  const controlId = htmlFor ?? generatedId
  const messageId = `${controlId}-message`
  const message = error ?? helper

  const control = isValidElement(children)
    ? cloneElement(children, {
        id: children.props.id ?? controlId,
        'aria-describedby': children.props['aria-describedby'] ?? (message ? messageId : undefined),
        invalid: children.props.invalid ?? Boolean(error),
      })
    : children

  return (
    <div ref={ref} className={cn('flex flex-col gap-2', className)} {...props}>
      {label && (
        <div className="flex items-baseline justify-between gap-3">
          <MicroLabel as="label" htmlFor={controlId}>
            {label}
            {optional && (
              <span className="ml-2 font-600 normal-case tracking-normal text-df-text-faint">
                {optionalLabel}
              </span>
            )}
          </MicroLabel>
          {action}
        </div>
      )}
      {control}
      {message && <FieldMessage id={messageId} error={Boolean(error)} text={message} />}
    </div>
  )
})

/**
 * The line under a control: helper text or an error. Exported for controls
 * that sit outside a Field, like a group of radios or a bare Switch.
 */
export function FieldMessage({ id, error, text, className }) {
  return (
    <p
      id={id}
      className={cn(
        'flex items-start gap-1.5 text-[13px] leading-snug',
        error ? 'text-df-danger' : 'text-df-text-muted',
        className
      )}
    >
      {error && <AlertCircle aria-hidden="true" className="mt-0.5 h-3.5 w-3.5 shrink-0" />}
      {text}
    </p>
  )
}
