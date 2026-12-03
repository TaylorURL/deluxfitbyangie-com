// Names a renderer with no GPU uses (Chrome's SwiftShader, Mesa's llvmpipe and
// the like). They draw shaders on the page's main thread.
const SOFTWARE_RENDERER = /swiftshader|llvmpipe|softpipe|software|basic render/i

// When a WebGL context draws in software, animating costs more than the page itself,
// so callers draw one frame and stop.
export function drawsInSoftware(gl) {
  const info = gl.getExtension('WEBGL_debug_renderer_info')
  const renderer = info
    ? gl.getParameter(info.UNMASKED_RENDERER_WEBGL)
    : gl.getParameter(gl.RENDERER)
  return SOFTWARE_RENDERER.test(String(renderer || ''))
}

// Reads the `data-gpu` flag index.html sets before first paint, which avoids opening
// a second WebGL context.
export function documentDrawsInSoftware() {
  return (
    typeof document !== 'undefined' &&
    document.documentElement.getAttribute('data-gpu') === 'software'
  )
}
