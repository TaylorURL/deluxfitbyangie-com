import { useEffect, useState } from 'react'

/**
 * Resolves `--df-*` custom properties to the values the browser computed for
 * them.
 *
 * Canvas and WebGL parse colour strings themselves and understand no `var()`,
 * so a surface painted outside the DOM cannot reference a token the way a
 * stylesheet does. The read happens after mount, once the stylesheet that
 * defines the tokens has certainly been applied; until then the returned list
 * is empty, which callers use as the signal that there is nothing to paint
 * yet.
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
