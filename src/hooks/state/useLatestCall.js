import { useCallback, useRef } from 'react'

// For loads that can overlap. Call it when a load starts; the function it returns stays true until a
// newer load starts, so an answer that arrives late can be dropped.
export function useLatestCall() {
  const latest = useRef(0)
  return useCallback(() => {
    latest.current += 1
    const mine = latest.current
    return () => mine === latest.current
  }, [])
}
