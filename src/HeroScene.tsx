import { useEffect, useRef } from 'react'
import * as THREE from 'three'

/* ---------- Procedural terrain ---------- */
const W = 16
const D = 11

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v))
const smooth = (e0: number, e1: number, x: number) => {
  const t = clamp((x - e0) / (e1 - e0), 0, 1)
  return t * t * (3 - 2 * t)
}
const hash = (x: number, y: number) => {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453
  return s - Math.floor(s)
}
const vnoise = (x: number, y: number) => {
  const xi = Math.floor(x), yi = Math.floor(y)
  const xf = x - xi, yf = y - yi
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf)
  const a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1)
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v
}
const fbm = (x: number, y: number, oct = 5) => {
  let s = 0, a = 0.5, f = 1
  for (let i = 0; i < oct; i++) { s += a * vnoise(x * f, y * f); f *= 2.03; a *= 0.5 }
  return s
}
const riverZ = (x: number) => 0.9 + 0.9 * Math.sin(x * 0.45 + 0.6) + 0.3 * Math.sin(x * 1.1)

function terrain(x: number, z: number) {
  const n = fbm(x * 0.22 + 3.1, z * 0.22 - 1.7)
  const r = 1 - Math.abs(2 * fbm(x * 0.3 - 5, z * 0.3 + 2, 4) - 1)
  let h = (n * 1.1 + r * r * 0.9) * 1.25
  h *= 0.55 + 0.6 * smooth(-D / 2, D / 2, -z)
  const d = Math.abs(z - riverZ(x))
  h *= 1 - Math.exp(-d * d * 0.9) * 0.85
  const e = Math.max(Math.abs(x) / (W / 2), Math.abs(z) / (D / 2))
  h *= 1 - smooth(0.8, 1, e) * 0.9
  const stress = clamp(0.18 + 0.62 * smooth(0.3, 3.2, d) + 0.35 * (fbm(x * 0.4 + 9, z * 0.4 + 4, 3) - 0.5) + 0.15 * h, 0, 1)
  return { h: h * 1.55, stress }
}

/* ---------- Shaders ---------- */
const vert = /* glsl */ `
attribute float aStress;
varying vec3 vP;
varying float vStress;
void main(){
  vP = position;
  vStress = aStress;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`

const frag = /* glsl */ `
uniform float uScan;
varying vec3 vP;
varying float vStress;
const vec3 AQUA  = vec3(0.275, 0.827, 0.902);
const vec3 AMBER = vec3(0.941, 0.651, 0.227);
float lines(float v){
  float w = fwidth(v);
  float c = abs(fract(v - 0.5) - 0.5) / max(w, 1e-4);
  return 1.0 - smoothstep(0.0, 1.3, c);
}
void main(){
  vec3 n = normalize(cross(dFdx(vP), dFdy(vP)));
  if (n.y < 0.0) n = -n;
  float light = clamp(dot(n, normalize(vec3(-0.5, 0.75, 0.45))), 0.0, 1.0);

  float h = vP.y;
  float contour = lines(h * 4.5);
  float major   = lines(h * 4.5 / 5.0);
  float wet = 1.0 - smoothstep(0.06, 0.32, h);

  vec3 sc = mix(AQUA, AMBER, smoothstep(0.3, 0.75, vStress));

  float d = vP.x - uScan;
  float trail = (1.0 - smoothstep(-0.25, 0.25, d)) * smoothstep(-7.0, -0.5, d);
  float band  = exp(-d * d * 2.2);

  vec3 col = vec3(0.035, 0.08, 0.12) * (0.35 + light * 1.7);
  col += AQUA * wet * 0.10;
  col += sc * (0.08 + 0.42 * light) * trail;
  col += sc * (contour * 0.75 + major * 0.7) * (0.30 + 0.70 * trail);

  vec2 g = vP.xz;
  vec2 gw = abs(fract(g - 0.5) - 0.5) / max(fwidth(g), vec2(1e-4));
  col += AQUA * (1.0 - smoothstep(0.0, 1.1, min(gw.x, gw.y))) * 0.07;

  col += AQUA * band * (0.30 + 0.9 * contour);

  float e = max(abs(vP.x) / ${(W / 2).toFixed(1)}, abs(vP.z) / ${(D / 2).toFixed(1)});
  float fade = 1.0 - smoothstep(0.72, 1.0, e);
  gl_FragColor = vec4(col, fade);
}`

interface Props {
  labels: { sat: string; station: string; stress: string }
}

export default function HeroScene({ labels }: Props) {
  const host = useRef<HTMLDivElement>(null)
  const labelRefs = useRef<(HTMLSpanElement | null)[]>([])

  useEffect(() => {
    const el = host.current
    if (!el) return

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
    } catch {
      el.classList.add('no-webgl')
      return
    }
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75))
    renderer.setClearColor(0x000000, 0)
    el.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 80)
    const world = new THREE.Group()
    scene.add(world)

    /* terrain mesh */
    const geo = new THREE.PlaneGeometry(W, D, 240, 160)
    geo.rotateX(-Math.PI / 2)
    const pos = geo.attributes.position as THREE.BufferAttribute
    const stress = new Float32Array(pos.count)
    for (let i = 0; i < pos.count; i++) {
      const t = terrain(pos.getX(i), pos.getZ(i))
      pos.setY(i, t.h)
      stress[i] = t.stress
    }
    geo.setAttribute('aStress', new THREE.BufferAttribute(stress, 1))
    const mat = new THREE.ShaderMaterial({
      vertexShader: vert,
      fragmentShader: frag,
      uniforms: { uScan: { value: 0 } },
      transparent: true,
    })
    world.add(new THREE.Mesh(geo, mat))

    /* ground stations */
    const stationDefs: [number, number][] = [
      [-1.6, riverZ(-1.6) + 0.55],
      [3.2, -1.7],
      [-5.0, -0.6],
      [5.4, 2.3],
      [0.6, -3.2],
    ]
    const rings: THREE.Mesh[] = []
    const stationObjs: THREE.Object3D[] = []
    const disposables: { dispose: () => void }[] = [geo, mat]
    stationDefs.forEach(([x, z]) => {
      const { h, stress: s } = terrain(x, z)
      const color = new THREE.Color().lerpColors(new THREE.Color('#46D3E6'), new THREE.Color('#F0A63A'), smooth(0.3, 0.75, s))
      const g = new THREE.Group()
      g.position.set(x, h, z)
      const beamGeo = new THREE.CylinderGeometry(0.012, 0.012, 1.1, 8)
      beamGeo.translate(0, 0.55, 0)
      const beamMat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false })
      g.add(new THREE.Mesh(beamGeo, beamMat))
      const dotGeo = new THREE.SphereGeometry(0.06, 16, 12)
      const dotMat = new THREE.MeshBasicMaterial({ color })
      const dot = new THREE.Mesh(dotGeo, dotMat)
      dot.position.y = 1.1
      g.add(dot)
      const ringGeo = new THREE.RingGeometry(0.1, 0.12, 40)
      ringGeo.rotateX(-Math.PI / 2)
      const ringMat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.8, side: THREE.DoubleSide, depthWrite: false })
      const ring = new THREE.Mesh(ringGeo, ringMat)
      ring.position.y = 0.02
      g.add(ring)
      rings.push(ring)
      world.add(g)
      stationObjs.push(dot)
      disposables.push(beamGeo, beamMat, dotGeo, dotMat, ringGeo, ringMat)
    })

    /* satellite + orbit + beam */
    const sat = new THREE.Group()
    const bodyGeo = new THREE.BoxGeometry(0.2, 0.2, 0.2)
    const bodyMat = new THREE.MeshBasicMaterial({ color: '#E7EFF6' })
    sat.add(new THREE.Mesh(bodyGeo, bodyMat))
    const panelGeo = new THREE.BoxGeometry(0.46, 0.012, 0.24)
    const panelMat = new THREE.MeshBasicMaterial({ color: '#2B7FA3' })
    const p1 = new THREE.Mesh(panelGeo, panelMat); p1.position.x = -0.36
    const p2 = new THREE.Mesh(panelGeo, panelMat); p2.position.x = 0.36
    sat.add(p1, p2)
    sat.rotation.set(0.5, 0, 0.2)
    world.add(sat)
    disposables.push(bodyGeo, bodyMat, panelGeo, panelMat)

    const SAT_Y = 3.0
    const SAT_Z = -1.2
    const orbitPts: THREE.Vector3[] = []
    for (let i = 0; i <= 80; i++) {
      const x = -11 + (22 * i) / 80
      orbitPts.push(new THREE.Vector3(x, SAT_Y + Math.sin((i / 80) * Math.PI) * 0.0, SAT_Z))
    }
    const orbitGeo = new THREE.BufferGeometry().setFromPoints(orbitPts)
    const orbitMat = new THREE.LineDashedMaterial({ color: '#46D3E6', transparent: true, opacity: 0.35, dashSize: 0.18, gapSize: 0.14 })
    const orbit = new THREE.Line(orbitGeo, orbitMat)
    orbit.computeLineDistances()
    world.add(orbit)
    disposables.push(orbitGeo, orbitMat)

    const coneH = SAT_Y - 0.3
    const coneGeo = new THREE.ConeGeometry(0.85, coneH, 40, 1, true)
    const coneMat = new THREE.MeshBasicMaterial({ color: '#46D3E6', transparent: true, opacity: 0.06, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, depthWrite: false })
    const cone = new THREE.Mesh(coneGeo, coneMat)
    world.add(cone)
    disposables.push(coneGeo, coneMat)

    /* labels (HTML, projected from 3D) */
    const anchors: THREE.Object3D[] = [sat, stationObjs[0], stationObjs[1]]
    const tmp = new THREE.Vector3()

    /* sizing */
    let aspect = 1
    const baseCam = new THREE.Vector3(0, 6.4, 11.6)
    const resize = () => {
      const w = el.clientWidth, h = el.clientHeight
      if (!w || !h) return
      aspect = w / h
      renderer.setSize(w, h)
      camera.aspect = aspect
      const wide = aspect > 1.25
      baseCam.set(0, 6.4, wide ? 11.6 : 11.6 + (1.25 - aspect) * 9)
      world.position.set(wide ? 3.1 : 0, wide ? -0.2 : -1.2, 0)
      world.scale.setScalar(wide ? 1 : 1.0)
      camera.updateProjectionMatrix()
      if (reduced) draw(3)
    }

    const mouse = new THREE.Vector2()
    const target = new THREE.Vector2()
    const onMove = (e: PointerEvent) => {
      target.set((e.clientX / window.innerWidth) * 2 - 1, (e.clientY / window.innerHeight) * 2 - 1)
    }
    if (!reduced) window.addEventListener('pointermove', onMove, { passive: true })

    const PERIOD = 27
    const draw = (scan: number, t = 0) => {
      mat.uniforms.uScan.value = scan
      const satVisible = scan < 10.5
      sat.visible = satVisible
      cone.visible = satVisible
      sat.position.set(scan, SAT_Y + Math.sin(t * 1.3) * 0.05, SAT_Z)
      sat.rotation.y = Math.sin(t * 0.5) * 0.15
      cone.position.set(scan, 0.3 + coneH / 2, SAT_Z)
      cone.scale.set(1, 1, 1)
      // cone apex up, base on ground; tilt toward scan line at z=0.3 is subtle, keep vertical
      rings.forEach((r, i) => {
        const p = (t * 0.55 + i * 0.27) % 1
        r.scale.setScalar(1 + p * 3.2)
        ;(r.material as THREE.MeshBasicMaterial).opacity = (1 - p) * 0.8
      })
      camera.position.set(baseCam.x + mouse.x * 0.9, baseCam.y - mouse.y * 0.45, baseCam.z)
      camera.lookAt(world.position.x * 0.3, 0.9, 0.4)
      world.updateMatrixWorld(true)
      renderer.render(scene, camera)

      const w = el.clientWidth, h = el.clientHeight
      anchors.forEach((obj, i) => {
        const lab = labelRefs.current[i]
        if (!lab) return
        obj.getWorldPosition(tmp)
        tmp.project(camera)
        const visible = tmp.z < 1 && (i !== 0 || satVisible)
        lab.style.opacity = visible ? '1' : '0'
        lab.style.transform = `translate3d(${((tmp.x * 0.5 + 0.5) * w).toFixed(1)}px, ${((-tmp.y * 0.5 + 0.5) * h).toFixed(1)}px, 0)`
      })
    }

    const ro = new ResizeObserver(resize)
    ro.observe(el)
    resize()

    let raf = 0
    let running = false
    const clock = new THREE.Clock()
    const loop = () => {
      raf = requestAnimationFrame(loop)
      const t = clock.getElapsedTime()
      mouse.lerp(target, 0.04)
      draw(-10 + ((t * 1.1) % PERIOD), t)
    }
    const start = () => { if (!running && !reduced) { running = true; clock.start(); loop() } }
    const stop = () => { running = false; cancelAnimationFrame(raf) }

    let inView = true
    const io = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting
      if (inView && !document.hidden) start(); else stop()
    })
    io.observe(el)
    const onVis = () => { if (document.hidden) stop(); else if (inView) start() }
    document.addEventListener('visibilitychange', onVis)
    if (reduced) draw(3)

    return () => {
      stop()
      io.disconnect()
      ro.disconnect()
      document.removeEventListener('visibilitychange', onVis)
      window.removeEventListener('pointermove', onMove)
      disposables.forEach((d) => d.dispose())
      renderer.dispose()
      if (renderer.domElement.parentNode === el) el.removeChild(renderer.domElement)
    }
  }, [])

  const items: { text: string; kind: string }[] = [
    { text: labels.sat, kind: 'sat' },
    { text: labels.station, kind: 'low' },
    { text: labels.stress, kind: 'high' },
  ]

  return (
    <div className="hero-scene" ref={host} aria-hidden="true">
      {items.map((it, i) => (
        <span key={it.kind} className={`scene-label ${it.kind}`} ref={(n) => { labelRefs.current[i] = n }}>
          {it.text}
        </span>
      ))}
    </div>
  )
}
