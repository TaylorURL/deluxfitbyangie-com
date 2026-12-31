import { useState } from 'react'
import { Loader2, Pencil, Plus, Trash2, X } from 'lucide-react'
import { Button, Card, Field, Input, MicroLabel, Select, Textarea } from '@deluxfit/ds'
import { deletePlan, savePlan } from '@/services/admin/AdminService'
import { useConfirm } from '@/hooks/confirmations/useConfirm'
import { FormError } from '@/components/forms/FormError'
import { FormSuccess } from '@/components/forms/FormSuccess'
import { EmptyState as AdminEmpty } from '@deluxfit/ds'
import { StatusBadge } from '@/views/admin/parts/StatusBadge'
import { formatDate as fmtDate } from '@/utils/dates/DateTimeUtility'
import { deleteProgramPrompt } from '../../../../constants/admin/ConfirmationConstants'

const emptyForm = () => ({ id: null, title: '', summary: '', status: 'draft', weeks: '' })

const weeksToText = content => {
  const weeks = content?.weeks
  if (!Array.isArray(weeks)) return ''
  return weeks.map(week => week?.title ?? '').join('\n')
}

const textToWeeks = text =>
  text
    .split('\n')
    .map(line => line.trim())
    .filter(Boolean)
    .map(title => ({ title }))

// Each line in the weeks textarea becomes one `content.weeks` entry, `{ title }`.
export default function PlanQuickEditor({ clientId, plans, reload }) {
  const confirm = useConfirm()
  const list = plans ?? []
  const [form, setForm] = useState(emptyForm)
  const [open, setOpen] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState(null)
  const [deletingId, setDeletingId] = useState(null)

  const set = key => event => setForm(prev => ({ ...prev, [key]: event.target.value }))

  const startCreate = () => {
    setForm(emptyForm())
    setError(null)
    setSuccess(null)
    setOpen(true)
  }

  const startEdit = plan => {
    setForm({
      id: plan.id,
      previous: plan,
      title: plan.title ?? '',
      summary: plan.summary ?? '',
      status: plan.status ?? 'draft',
      weeks: weeksToText(plan.content),
    })
    setError(null)
    setSuccess(null)
    setOpen(true)
  }

  const closeForm = () => {
    setOpen(false)
    setForm(emptyForm())
  }

  const handleSave = async event => {
    event.preventDefault()
    if (!form.title.trim()) {
      setError('A plan title is required.')
      return
    }
    setSaving(true)
    setError(null)
    setSuccess(null)
    try {
      const weeks = textToWeeks(form.weeks)
      await savePlan({
        id: form.id || undefined,
        previous: form.previous,
        userId: clientId,
        title: form.title.trim(),
        summary: form.summary.trim() || undefined,
        status: form.status,
        content: weeks.length ? { weeks } : undefined,
      })
      setSuccess(form.id ? 'Plan updated.' : 'Plan created.')
      setOpen(false)
      setForm(emptyForm())
      await reload()
    } catch (saveError) {
      setError(saveError?.message || 'Could not save the plan.')
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async plan => {
    const ok = await confirm(deleteProgramPrompt(plan))
    if (!ok) return
    const id = plan.id
    setDeletingId(id)
    setError(null)
    setSuccess(null)
    try {
      await deletePlan(id)
      await reload()
    } catch (deleteError) {
      setError(deleteError?.message || 'Could not delete the plan.')
    } finally {
      setDeletingId(null)
    }
  }

  return (
    <div className="grid gap-4">
      <div className="flex items-center justify-between gap-3">
        <MicroLabel>
          {list.length} plan{list.length === 1 ? '' : 's'}
        </MicroLabel>
        {!open && (
          <Button type="button" variant="outline" size="sm" onClick={startCreate}>
            <Plus className="h-4 w-4" aria-hidden="true" />
            New Plan
          </Button>
        )}
      </div>

      {list.length === 0 ? (
        <AdminEmpty body="No training plans yet for this client." />
      ) : (
        <div className="grid gap-2">
          {list.map(plan => (
            <Card
              key={plan.id}
              variant="inset"
              padded={false}
              className="flex items-start justify-between gap-3 px-4 py-3"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-600 text-df-text">{plan.title}</span>
                  <StatusBadge status={plan.status} />
                </div>
                {plan.summary && (
                  <p className="mt-1 text-sm leading-relaxed text-df-text-muted">{plan.summary}</p>
                )}
                <p className="mt-1 text-xs text-df-text-faint">
                  {Array.isArray(plan.content?.weeks)
                    ? `${plan.content.weeks.length} weeks · `
                    : ''}
                  {fmtDate(plan.created_at)}
                </p>
              </div>
              <div className="flex shrink-0 gap-1">
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => startEdit(plan)}
                  aria-label={`Edit ${plan.title}`}
                >
                  <Pencil className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => handleDelete(plan)}
                  disabled={deletingId === plan.id}
                  aria-label={`Delete ${plan.title}`}
                >
                  {deletingId === plan.id ? (
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  )}
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}

      {open && (
        <Card variant="surface">
          <form onSubmit={handleSave} className="grid gap-5">
            <div className="flex items-center justify-between">
              <p className="text-sm font-600 text-df-text">{form.id ? 'Edit Plan' : 'New Plan'}</p>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={closeForm}
                aria-label="Close Form"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Title" className="sm:col-span-2">
                <Input
                  value={form.title}
                  onChange={set('title')}
                  placeholder="12-Week Strength Block"
                />
              </Field>
              <Field label="Status">
                <Select value={form.status} onChange={set('status')}>
                  <option value="draft">Draft</option>
                  <option value="active">Active</option>
                  <option value="archived">Archived</option>
                </Select>
              </Field>
            </div>
            <Field label="Summary" helper="A short description shown to the client.">
              <Textarea value={form.summary} onChange={set('summary')} rows={2} />
            </Field>
            <Field label="Weeks" helper="One week per line. Each line becomes a week title.">
              <Textarea
                value={form.weeks}
                onChange={set('weeks')}
                rows={5}
                placeholder={'Week 1, Foundation\nWeek 2, Build\nWeek 3, Peak'}
              />
            </Field>
            <div className="flex gap-3">
              <Button type="submit" size="md" disabled={saving}>
                {saving ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    Saving…
                  </>
                ) : form.id ? (
                  'Save Plan'
                ) : (
                  'Create Plan'
                )}
              </Button>
            </div>
          </form>
        </Card>
      )}

      <FormError body={error} />
      {success && <FormSuccess heading="Done" body={success} />}
    </div>
  )
}
