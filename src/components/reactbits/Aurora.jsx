import { Renderer, Program, Mesh, Color, Triangle } from 'ogl'
import { useEffect, useMemo, useRef } from 'react'
import { framePump } from '../../utils/frames/FramePumpUtility'
import { drawsInSoftware } from '@/services/rendering/SoftwareRendererService'

const VERT = `#version 300 es
in vec2 position;
void main() {
  gl_Position = vec4(position, 0.0, 1.0);
}
`

const FRAG = `#version 300 es
precision highp float;

uniform float uTime;
uniform float uAmplitude;
uniform vec3 uColorStops[3];
uniform vec2 uResolution;
uniform float uBlend;

out vec4 fragColor;

vec3 permute(vec3 x) {
  return mod(((x * 34.0) + 1.0) * x, 289.0);
}

float snoise(vec2 v){
  const vec4 C = vec4(
      0.211324865405187, 0.366025403784439,
      -0.577350269189626, 0.024390243902439
  );
  vec2 i  = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod(i, 289.0);

  vec3 p = permute(
      permute(i.y + vec3(0.0, i1.y, 1.0))
    + i.x + vec3(0.0, i1.x, 1.0)
  );

  vec3 m = max(
      0.5 - vec3(
          dot(x0, x0),
          dot(x12.xy, x12.xy),
          dot(x12.zw, x12.zw)
      ), 
      0.0
  );
  m = m * m;
  m = m * m;

  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0*a0 + h*h);

  vec3 g;
  g.x  = a0.x  * x0.x  + h.x  * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

struct ColorStop {
  vec3 color;
  float position;
};

#define COLOR_RAMP(colors, factor, finalColor) {              \
  int index = 0;                                            \
  for (int i = 0; i < 2; i++) {                               \
     ColorStop currentColor = colors[i];                    \
     bool isInBetween = currentColor.position <= factor;    \
     index = int(mix(float(index), float(i), float(isInBetween))); \
  }                                                         \
  ColorStop currentColor = colors[index];                   \
  ColorStop nextColor = colors[index + 1];                  \
  float range = nextColor.position - currentColor.position; \
  float lerpFactor = (factor - currentColor.position) / range; \
  finalColor = mix(currentColor.color, nextColor.color, lerpFactor); \
}

void main() {
  vec2 uv = gl_FragCoord.xy / uResolution;
  
  ColorStop colors[3];
  colors[0] = ColorStop(uColorStops[0], 0.0);
  colors[1] = ColorStop(uColorStops[1], 0.5);
  colors[2] = ColorStop(uColorStops[2], 1.0);
  
  vec3 rampColor;
  COLOR_RAMP(colors, uv.x, rampColor);
  
  float height = snoise(vec2(uv.x * 2.0 + uTime * 0.1, uTime * 0.25)) * 0.5 * uAmplitude;
  height = exp(height);
  height = (uv.y * 2.0 - height + 0.2);
  float intensity = 0.6 * height;
  
  float midPoint = 0.20;
  float auroraAlpha = smoothstep(midPoint - uBlend * 0.5, midPoint + uBlend * 0.5, intensity);
  
  vec3 auroraColor = intensity * rampColor;
  
  fragColor = vec4(auroraColor * auroraAlpha, auroraAlpha);
}
`

export default function Aurora(props) {
  const {
    colorStops = ['var(--df-aurora-deep)', 'var(--df-aurora-mid)', 'var(--df-aurora-black)'],
    amplitude = 1.0,
    blend = 0.5,
  } = props
  const propsRef = useRef(props)
  propsRef.current = props

  const ctnDom = useRef(null)

  // Parsing three hex strings into GL floats is the same work on every frame as
  // it is once, so it is keyed on the stops themselves and handed to the loop
  // through a ref the effect never has to be rebuilt for.
  const colorStopsKey = colorStops.join('|')
  const colorStopsArray = useMemo(
    () =>
      colorStops.map(hex => {
        const c = new Color(hex)
        return [c.r, c.g, c.b]
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [colorStopsKey]
  )
  const colorStopsRef = useRef(colorStopsArray)
  colorStopsRef.current = colorStopsArray

  useEffect(() => {
    const ctn = ctnDom.current
    if (!ctn) return

    // Devices that cannot create a WebGL context (some ChromeOS builds, older
    // GPUs, software-only renderers) would crash OGL's Renderer constructor.
    // Detecting support up front lets the component stay mounted as an empty
    // container rather than throwing into the error boundary.
    const probe = document.createElement('canvas')
    const probeCtx = probe.getContext('webgl2') || probe.getContext('webgl')
    if (!probeCtx) return
    const software = drawsInSoftware(probeCtx)
    probeCtx.getExtension('WEBGL_lose_context')?.loseContext()

    // No geometry edge reaches the screen — the quad covers the viewport and
    // everything visible is a soft gradient inside it — so multisampling costs
    // a multiple of the fragment work and resolves to the same pixels.
    const renderer = new Renderer({
      alpha: true,
      premultipliedAlpha: true,
      antialias: false,
    })
    const gl = renderer.gl
    gl.clearColor(0, 0, 0, 0)
    gl.enable(gl.BLEND)
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
    gl.canvas.style.backgroundColor = 'transparent'

    let program

    // The gradient is shaded per pixel, so its cost scales with the size of the
    // drawing buffer. Past this width the noise field is soft enough that
    // rendering under 1:1 and letting the canvas scale up is indistinguishable.
    const MAX_RENDER_DIM = 1920
    function resize() {
      if (!ctn) return
      const width = ctn.offsetWidth
      const height = ctn.offsetHeight
      const longestSide = Math.max(width, height)
      renderer.dpr = longestSide > MAX_RENDER_DIM ? MAX_RENDER_DIM / longestSide : 1
      renderer.setSize(width, height)
      if (program) {
        program.uniforms.uResolution.value = [gl.canvas.width, gl.canvas.height]
      }
    }
    window.addEventListener('resize', resize)

    const geometry = new Triangle(gl)
    if (geometry.attributes.uv) {
      delete geometry.attributes.uv
    }

    program = new Program(gl, {
      vertex: VERT,
      fragment: FRAG,
      uniforms: {
        uTime: { value: 0 },
        uAmplitude: { value: amplitude },
        uColorStops: { value: colorStopsRef.current },
        uResolution: { value: [gl.canvas.width, gl.canvas.height] },
        uBlend: { value: blend },
      },
    })

    const mesh = new Mesh(gl, { geometry, program })
    ctn.appendChild(gl.canvas)

    const draw = t => {
      const { time = t * 0.01, speed = 1.0 } = propsRef.current
      program.uniforms.uTime.value = time * speed * 0.1
      program.uniforms.uAmplitude.value = propsRef.current.amplitude ?? 1.0
      program.uniforms.uBlend.value = propsRef.current.blend ?? blend
      program.uniforms.uColorStops.value = colorStopsRef.current
      renderer.render({ scene: mesh })
    }
    // A wash a machine with no GPU would have to draw in software is drawn
    // once and held: on one of those a frame costs more than the page paints
    // in the same time.
    const stopPump = software ? () => {} : framePump(ctn, draw)

    resize()
    if (software) draw(0)

    return () => {
      stopPump()
      window.removeEventListener('resize', resize)
      if (ctn && gl.canvas.parentNode === ctn) {
        ctn.removeChild(gl.canvas)
      }
      gl.getExtension('WEBGL_lose_context')?.loseContext()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [amplitude])

  return <div ref={ctnDom} className="h-full w-full" />
}
