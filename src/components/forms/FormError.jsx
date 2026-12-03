import { AlertCircle } from 'lucide-react'
import { cn } from '@deluxfit/ds'
import { FEEDBACK_SHELL } from '@/constants/forms/FormFeedbackConstants'

export function FormError({ heading, body, className }) {
  if (!body && !heading) return null
  return (
    <div
      role="alert"
      className={cn(
        FEEDBACK_SHELL,
        'border-df-danger/50 bg-df-danger-soft text-df-danger',
        className
      )}
    >
      <AlertCircle aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
      <div className="flex min-w-0 flex-col gap-2">
        {heading && <p className="font-700 uppercase tracking-[0.14em]">{heading}</p>}
        {body && <p className={cn(heading && 'text-df-text-muted')}>{body}</p>}
      </div>
    </div>
  )
}
