import { Select } from '@deluxfit/ds'
import { clientLabel } from '@/utils/clients/ClientUtility'

export function ClientSelect({ clients, value, onChange, placeholder = 'Select a client…', id }) {
  return (
    <Select id={id} value={value ?? ''} onChange={event => onChange(event.target.value)}>
      <option value="" disabled>
        {placeholder}
      </option>
      {clients.map(client => (
        <option key={client.id} value={client.id}>
          {clientLabel(client)}
          {client.email ? ` · ${client.email}` : ''}
        </option>
      ))}
    </Select>
  )
}
