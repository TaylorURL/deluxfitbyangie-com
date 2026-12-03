import { AlertCircle, CheckCircle2 } from 'lucide-react'
import { cn } from '@deluxfit/ds'

/**
 * The success and error messages a form shows, in one shared style. They have
 * no outer margin, so the form decides where they sit.
 */
const SHELL = 'flex items-start gap-3 rounded-df-md border px-4 py-3.5 text-sm leading-relaxed'

export function FormSuccess({ heading, body, className }) {
  return (
    <div
      role="status"
      className={cn(SHELL, 'border-df-positive/50 bg-df-positive-soft text-df-positive', className)}
    >
      <CheckCircle2 aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
      <div className="flex min-w-0 flex-col gap-2">
        <p className="font-700 uppercase tracking-[0.14em]">{heading}</p>
        {body && <p className="text-df-text-muted">{body}</p>}
      </div>
    </div>
  )
}

export function FormError({ heading, body, className }) {
  if (!body && !heading) return null
  return (
    <div
      role="alert"
      className={cn(SHELL, 'border-df-danger/50 bg-df-danger-soft text-df-danger', className)}
    >
      <AlertCircle aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
      <div className="flex min-w-0 flex-col gap-2">
        {heading && <p className="font-700 uppercase tracking-[0.14em]">{heading}</p>}
        {body && <p className={cn(heading && 'text-df-text-muted')}>{body}</p>}
      </div>
    </div>
  )
}
