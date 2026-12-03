import { useCallback, useEffect, useState } from 'react'

// Runs `loader` when `deps` change. Returns { data, loading, error, reload }; `data` stays
// `initial` while loading and after a failure.
export function useAsyncData(loader, deps, initial = null) {
  const [state, setState] = useState({ data: initial, loading: true, error: null })

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const run = useCallback(loader, deps)

  const load = useCallback(async () => {
    setState(prev => ({ ...prev, loading: true, error: null }))
    try {
      const data = await run()
      setState({ data, loading: false, error: null })
    } catch (error) {
      setState({ data: initial, loading: false, error: error?.message || 'Failed to load.' })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [run])

  useEffect(() => {
    let active = true
    setState(prev => ({ ...prev, loading: true, error: null }))
    run()
      .then(data => active && setState({ data, loading: false, error: null }))
      .catch(
        error =>
          active &&
          setState({ data: initial, loading: false, error: error?.message || 'Failed to load.' })
      )
    return () => {
      active = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [run])

  return { ...state, reload: load }
}
