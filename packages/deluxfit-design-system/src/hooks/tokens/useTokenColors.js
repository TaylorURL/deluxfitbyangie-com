import { useEffect, useState } from 'react'

/**
 * Reads the computed values of `--df-*` variables, for canvas and WebGL,
 * which can't use `var()`. Reads after mount; until then it returns an empty
 * list, which tells callers there is nothing to paint yet.
 *
 * @param {string[]} names - custom property names, including the leading `--`
 * @returns {string[]} resolved values, in the order asked for
 */
export function useTokenColors(names) {
  const key = names.join(' ')
  const [colors, setColors] = useState([])

  useEffect(() => {
    const styles = getComputedStyle(document.documentElement)
    setColors(key.split(' ').map(name => styles.getPropertyValue(name).trim()))
  }, [key])

  return colors
}
