import { useEffect, useState } from 'react'

// For canvas and WebGL, which can't use `var()`. Takes names with the leading `--`; returns an
// empty list until after mount, which tells callers there is nothing to paint yet.
export function useTokenColors(names) {
  const key = names.join(' ')
  const [colors, setColors] = useState([])

  useEffect(() => {
    const styles = getComputedStyle(document.documentElement)
    setColors(key.split(' ').map(name => styles.getPropertyValue(name).trim()))
  }, [key])

  return colors
}
