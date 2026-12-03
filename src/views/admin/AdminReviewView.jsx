import { useState } from 'react'
import { Field } from '@deluxfit/ds'
import { listClients } from '@/services/admin/AdminService'
import { FormError } from '@/components/forms/FormError'
import { EmptyState as AdminEmpty, PanelHeading as SectionHeading } from '@deluxfit/ds'
import { AdminLoading } from '@/views/admin/parts/AdminLoading'
import { ClientSelect } from '@/views/admin/parts/ClientSelect'
import { SectionCard } from '@/views/admin/parts/SectionCard'
import { useAsyncData } from '@/hooks/admin/useAsyncData'
import ClientDetail from './parts/clients/ClientDetail'

export default function AdminReviewView() {
  const { data: clients, loading, error } = useAsyncData(listClients, [], [])
  const [selected, setSelected] = useState('')

  return (
    <div className="grid gap-6">
      <SectionHeading
        title="Monthly review"
        intro="Review progress, photos, and measurements, and update the program, all from one place."
      />

      <SectionCard>
        {loading ? (
          <AdminLoading label="Loading clients…" />
        ) : error ? (
          <FormError body={error} />
        ) : (clients ?? []).length === 0 ? (
          <AdminEmpty body="No clients yet." />
        ) : (
          <Field label="Client">
            <ClientSelect
              clients={clients}
              value={selected}
              onChange={setSelected}
              placeholder="Choose a client to review…"
              id="review-client"
            />
          </Field>
        )}
      </SectionCard>

      {selected ? (
        <ClientDetail clientId={selected} emphasis="review" />
      ) : (
        <SectionCard>
          <AdminEmpty
            title="No client selected"
            body="Choose a client above to start their monthly review."
          />
        </SectionCard>
      )}
    </div>
  )
}
