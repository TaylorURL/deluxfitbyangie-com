import { useContext } from 'react'
import { ConfirmContext } from '@/context/confirmations/ConfirmContext'

export function useConfirm() {
  const confirm = useContext(ConfirmContext)
  if (!confirm) throw new Error('useConfirm needs a ConfirmProvider above it')
  return confirm
}
