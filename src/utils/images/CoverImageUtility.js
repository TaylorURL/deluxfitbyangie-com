const MAX_SIDE = 1400
const QUALITY = 0.86

/** A picked photo as a JPEG small enough for a phone to load quickly. Throws when the browser can't read it. */
export async function coverImageFrom(file) {
  let bitmap
  try {
    bitmap = await createImageBitmap(file)
  } catch {
    throw new Error('This picture could not be opened. Choose a JPG or PNG.')
  }
  const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height))
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(bitmap.width * scale)
  canvas.height = Math.round(bitmap.height * scale)
  const context = canvas.getContext('2d')
  // JPEG has no transparency, and a clear area would otherwise turn black.
  context.fillStyle = '#fff'
  context.fillRect(0, 0, canvas.width, canvas.height)
  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height)
  bitmap.close()
  const blob = await new Promise(resolve => {
    canvas.toBlob(resolve, 'image/jpeg', QUALITY)
  })
  if (!blob) throw new Error('This picture could not be prepared. Try another one.')
  return new File([blob], 'cover.jpg', { type: 'image/jpeg' })
}
