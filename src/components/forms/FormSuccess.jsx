import { CheckCircle2 } from 'lucide-react'
import { cn } from '@deluxfit/ds'
import { FEEDBACK_SHELL } from '@/constants/forms/FormFeedbackConstants'

export function FormSuccess({ heading, body, className }) {
  return (
    <div
      role="status"
      className={cn(
        FEEDBACK_SHELL,
        'border-df-positive/50 bg-df-positive-soft text-df-positive',
        className
      )}
    >
      <CheckCircle2 aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
      <div className="flex min-w-0 flex-col gap-2">
        <p className="font-700 uppercase tracking-[0.14em]">{heading}</p>
        {body && <p className="text-df-text-muted">{body}</p>}
      </div>
    </div>
  )
}
