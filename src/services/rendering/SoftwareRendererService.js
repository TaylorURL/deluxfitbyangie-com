// Names a renderer with no GPU uses (Chrome's SwiftShader, Mesa's llvmpipe and
// the like). They draw shaders on the page's main thread.
const SOFTWARE_RENDERER = /swiftshader|llvmpipe|softpipe|software|basic render/i

/**
 * Whether a WebGL context draws in software. If it does, animating costs more
 * than the page itself, so callers draw one frame and stop.
 *
 * @param {WebGLRenderingContext | WebGL2RenderingContext} gl
 * @returns {boolean}
 */
export function drawsInSoftware(gl) {
  const info = gl.getExtension('WEBGL_debug_renderer_info')
  const renderer = info
    ? gl.getParameter(info.UNMASKED_RENDERER_WEBGL)
    : gl.getParameter(gl.RENDERER)
  return SOFTWARE_RENDERER.test(String(renderer || ''))
}

/**
 * The same answer, read from `data-gpu="software"`, which a script in
 * index.html sets on the root before first paint (the stylesheet uses it too).
 * Reading it avoids opening a second WebGL context.
 *
 * @returns {boolean}
 */
export function documentDrawsInSoftware() {
  return (
    typeof document !== 'undefined' &&
    document.documentElement.getAttribute('data-gpu') === 'software'
  )
}
