import { useState } from 'react'
import { ArrowRight, Loader2, Mail, User } from 'lucide-react'
import { Button, Field, Input, Panel, Textarea } from '@deluxfit/ds'
import { useContent } from '@/hooks/language/useContent'
import { useAuth } from '@/hooks/auth/useAuth'
import { Link } from '@/components/routing/Link'
import { submitForm } from '@/services/forms/FormSubmissionService'
import { startCheckout } from '@/services/payments/PaymentService'
import { FormError, FormSuccess } from './FormFeedback'

// Where a signed-out visitor goes to make an account, and the path that brings them back here.
const SIGNUP_HREF = `/signup?next=${encodeURIComponent('/membership#sign-up')}`

const STATUS = { idle: 'idle', working: 'working', success: 'success', error: 'error' }

/**
 * Collects the basics, then sends the visitor to Stripe Checkout for the
 * subscription. If Stripe isn't set up, it records the interest and shows a
 * notice instead of faking a charge. The visitor must sign in first:
 * `stripe-webhook` opens access for the user that `create-checkout` attached,
 * so a payment made signed out would take the money and unlock nothing.
 */
export default function MembershipSignupForm() {
  const { membership, forms } = useContent()
  const copy = membership.signupForm
  const { user, loading: authLoading } = useAuth()

  const [values, setValues] = useState({ name: '', email: '', notes: '' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState(STATUS.idle)
  const [notice, setNotice] = useState(null)
  const [errorBody, setErrorBody] = useState(null)

  const handleChange = key => event => {
    setValues(prev => ({ ...prev, [key]: event.target.value }))
    if (errors[key]) setErrors(prev => ({ ...prev, [key]: undefined }))
  }

  const handleSubmit = async event => {
    event.preventDefault()
    const nextErrors = {}
    if (!values.name.trim()) nextErrors.name = copy.required
    if (!values.email.trim()) nextErrors.email = copy.required
    else if (!values.email.includes('@')) nextErrors.email = copy.invalidEmail
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) return

    setStatus(STATUS.working)
    setErrorBody(null)
    try {
      const result = await startCheckout('membership')
      if (result.status === 'redirecting') return // The browser is now going to Stripe.
      // No redirect means Stripe isn't set up, so record the interest and say so
      // instead of confirming a subscription that doesn't exist.
      await submitForm('membership-signup', values)
      setNotice(result.message)
      setStatus(STATUS.success)
    } catch (error) {
      setErrorBody(error?.message || copy.errorBody)
      setStatus(STATUS.error)
    }
  }

  if (status === STATUS.success) {
    return (
      <FormSuccess
        heading={copy.successHeading}
        body={notice ? `${notice} ${copy.followUp}` : copy.successBody}
      />
    )
  }

  if (!authLoading && !user) {
    return (
      <Panel>
        <h3 className="text-lg font-600 text-df-text">{copy.accountFirstHeading}</h3>
        <p className="mt-3 text-[15px] leading-relaxed text-df-text-muted">
          {copy.accountFirstBody}
        </p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Button asChild size="lg" className="w-full sm:w-auto">
            <Link href={SIGNUP_HREF}>
              {copy.accountFirstCta}
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </Button>
          <Link
            href={`/login?next=${encodeURIComponent('/membership#sign-up')}`}
            className="text-sm font-600 text-df-accent-bright underline-offset-4 hover:underline"
          >
            {copy.accountFirstSignIn}
          </Link>
        </div>
      </Panel>
    )
  }

  return (
    <Panel as="form" noValidate onSubmit={handleSubmit}>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label={copy.nameLabel} error={errors.name}>
          <Input
            icon={User}
            value={values.name}
            onChange={handleChange('name')}
            placeholder={copy.namePlaceholder}
            autoComplete="name"
            required
          />
        </Field>
        <Field label={copy.emailLabel} error={errors.email}>
          <Input
            icon={Mail}
            type="email"
            inputMode="email"
            value={values.email}
            onChange={handleChange('email')}
            placeholder={copy.emailPlaceholder}
            autoComplete="email"
            required
          />
        </Field>
      </div>

      <Field
        label={copy.notesLabel}
        helper={copy.notesHelper}
        optional
        optionalLabel={forms.optional}
        className="mt-5"
      >
        <Textarea
          autoGrow
          rows={2}
          value={values.notes}
          onChange={handleChange('notes')}
          placeholder={copy.notesPlaceholder}
        />
      </Field>

      <Button
        type="submit"
        size="lg"
        disabled={status === STATUS.working}
        className="mt-7 w-full sm:w-auto"
      >
        {status === STATUS.working ? (
          <>
            <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" />
            {copy.submittingLabel}
          </>
        ) : (
          <>
            {copy.submitLabel}
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </>
        )}
      </Button>

      <FormError className="mt-4" body={status === STATUS.error ? errorBody : undefined} />
    </Panel>
  )
}
