export const clientLabel = client =>
  client?.full_name || client?.email || client?.id?.slice(0, 8) || 'Client'
