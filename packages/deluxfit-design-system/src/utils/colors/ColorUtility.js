// Takes `#rgb` or `#rrggbb`; returns the three 0..1 floats a shader uniform takes, or black if unreadable.
export function hexToUnitRgb(hex) {
  const value = hex.replace('#', '')
  const full =
    value.length === 3
      ? value
          .split('')
          .map(char => char + char)
          .join('')
      : value
  const int = parseInt(full, 16)
  if (Number.isNaN(int)) return [0, 0, 0]
  return [((int >> 16) & 255) / 255, ((int >> 8) & 255) / 255, (int & 255) / 255]
}
