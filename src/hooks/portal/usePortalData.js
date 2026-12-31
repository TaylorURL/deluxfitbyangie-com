import { useCallback, useEffect, useRef, useState } from 'react'
import { useAuth } from '@/hooks/auth/useAuth'
import { useLatestCall } from '@/hooks/state/useLatestCall'
import { previewContent, previewEntitlements } from '../../utils/portal/PreviewUtility'
import {
  deriveEntitlements,
  getBookings,
  getContentItems,
  getMemberships,
  getMessages,
  getNutritionPlan,
  getPlans,
  getProfile,
  getProgressEntries,
} from '@/services/portal/PortalService'

// `previewLevel` shows the portal under a client's access rules instead of the caller's.
// Only staff can use it; a client already sees their own.
export function usePortalData({ previewLevel = null } = {}) {
  const { user, isStaff } = useAuth()
  const userId = user?.id

  const [state, setState] = useState({
    loading: true,
    profile: null,
    memberships: [],
    plans: [],
    progress: [],
    bookings: [],
    messages: [],
    content: [],
    nutrition: null,
    nutritionError: null,
  })

  const startAll = useLatestCall()
  const startProgress = useLatestCall()
  const startMessages = useLatestCall()

  // A save that ends after the account changed still calls its reload, which must load the current account.
  const userIdRef = useRef(userId)
  userIdRef.current = userId

  const loadAll = useCallback(async () => {
    const isLatest = startAll()
    const isLatestProgress = startProgress()
    const isLatestMessages = startMessages()
    if (!userId) return
    const [profile, memberships, plans, progress, bookings, messages, content, nutrition] =
      await Promise.all([
        getProfile(userId),
        getMemberships(userId),
        getPlans(userId),
        getProgressEntries(userId),
        getBookings(userId),
        getMessages(userId),
        getContentItems(),
        getNutritionPlan(userId),
      ])
    if (!isLatest()) return
    const keepProgress = !isLatestProgress()
    const keepMessages = !isLatestMessages()
    setState(prev => ({
      loading: false,
      profile,
      memberships,
      plans,
      progress: keepProgress ? prev.progress : progress,
      bookings,
      messages: keepMessages ? prev.messages : messages,
      content,
      nutrition: nutrition.plan,
      nutritionError: nutrition.error,
    }))
  }, [userId, startAll, startProgress, startMessages])

  useEffect(() => {
    setState(prev => ({ ...prev, loading: true }))
    loadAll()
  }, [loadAll])

  const reloadProgress = useCallback(async () => {
    if (!userIdRef.current) return
    const isLatest = startProgress()
    const progress = await getProgressEntries(userIdRef.current)
    if (isLatest()) setState(prev => ({ ...prev, progress }))
  }, [startProgress])

  const reloadMessages = useCallback(async () => {
    if (!userIdRef.current) return
    const isLatest = startMessages()
    const messages = await getMessages(userIdRef.current)
    if (isLatest()) setState(prev => ({ ...prev, messages }))
  }, [startMessages])

  // Staff can read every library row, so the preview applies the chosen level's
  // entitlements and filters the rows to what that level can read.
  const preview = isStaff ? previewEntitlements(previewLevel) : null

  return {
    ...state,
    content: preview ? previewContent(state.content, previewLevel) : state.content,
    entitlements: preview ?? deriveEntitlements(state.memberships),
    previewLevel: preview ? previewLevel : null,
    reloadProgress,
    reloadMessages,
  }
}
