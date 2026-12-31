import { useCallback, useEffect, useRef, useState } from 'react'
import { useLatestCall } from '@/hooks/state/useLatestCall'

// Runs `loader` when `deps` change. Returns { data, loading, error, reload }; `data` stays
// `initial` while loading and after a failure.
export function useAsyncData(loader, deps, initial = null) {
  const [blank] = useState(initial)
  const [state, setState] = useState({ data: blank, loading: true, error: null })
  const startLoad = useLatestCall()

  // A save that ends after `deps` changed still calls `reload`, which must load the current `deps`.
  const loaderRef = useRef(loader)
  loaderRef.current = loader

  const load = useCallback(async () => {
    const isLatest = startLoad()
    setState(prev => ({ ...prev, loading: true, error: null }))
    try {
      const data = await loaderRef.current()
      if (isLatest()) setState({ data, loading: false, error: null })
    } catch (error) {
      if (!isLatest()) return
      setState({ data: blank, loading: false, error: error?.message || 'Failed to load.' })
    }
  }, [blank, startLoad])

  useEffect(() => {
    load()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  return { ...state, reload: load }
}
