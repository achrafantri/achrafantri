import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export const GROUP_COLORS = ['#46D3E6', '#F0A63A', '#8FA8FF', '#5EE6A8', '#F27D8B', '#E8D9A8']

interface Props {
  groups: { name: string; items: string[] }[]
  active: number // -1 = all
}

interface Node {
  sprite: THREE.Sprite
  groups: number[]
  tex: THREE.CanvasTexture
  mat: THREE.SpriteMaterial
  base: THREE.Vector2
}

function makeLabel(text: string, color: string) {
  const dpr = 2
  const fontPx = 26
  const c = document.createElement('canvas')
  const ctx = c.getContext('2d')!
  ctx.font = `500 ${fontPx * dpr}px "IBM Plex Mono", ui-monospace, monospace`
  const tw = ctx.measureText(text).width
  const padX = 20 * dpr, h = 48 * dpr
  c.width = Math.ceil(tw + padX * 2)
  c.height = h
  ctx.font = `500 ${fontPx * dpr}px "IBM Plex Mono", ui-monospace, monospace`
  ctx.textBaseline = 'middle'
  const r = h / 2
  ctx.beginPath()
  ctx.roundRect(2, 2, c.width - 4, h - 4, r)
  ctx.fillStyle = 'rgba(5,14,23,0.82)'
  ctx.fill()
  ctx.lineWidth = 2 * dpr * 0.6
  ctx.strokeStyle = color
  ctx.globalAlpha = 0.65
  ctx.stroke()
  ctx.globalAlpha = 1
  ctx.fillStyle = '#E7EFF6'
  ctx.fillText(text, padX, h / 2 + 1)
  const tex = new THREE.CanvasTexture(c)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = 4
  return { tex, ratio: c.width / c.height }
}

export default function SkillSphere({ groups, active }: Props) {
  const host = useRef<HTMLDivElement>(null)
  const activeRef = useRef(active)
  activeRef.current = active

  useEffect(() => {
    const el = host.current
    if (!el) return
    let disposed = false
    let cleanup = () => {}

    const init = () => {
      if (disposed) return
      let renderer: THREE.WebGLRenderer
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
      } catch {
        el.classList.add('no-webgl')
        return
      }
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
      renderer.setClearColor(0x000000, 0)
      el.appendChild(renderer.domElement)

      const scene = new THREE.Scene()
      const camera = new THREE.PerspectiveCamera(22, 1, 0.1, 80)
      camera.position.set(0, 0, 20)
      const R = 3.3
      const sphere = new THREE.Group()
      scene.add(sphere)

      // merge duplicate words across groups
      const map = new Map<string, number[]>()
      groups.forEach((g, gi) => g.items.forEach((w) => map.set(w, [...(map.get(w) ?? []), gi])))
      const words = [...map.entries()]
      const N = words.length

      const nodes: Node[] = []
      words.forEach(([word, gs], i) => {
        const y = 1 - (i / (N - 1)) * 2
        const rad = Math.sqrt(1 - y * y)
        const a = Math.PI * (3 - Math.sqrt(5)) * i
        const { tex, ratio } = makeLabel(word, GROUP_COLORS[gs[0] % GROUP_COLORS.length])
        const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false })
        const sprite = new THREE.Sprite(mat)
        const hgt = Math.min(0.4, 2.6 / ratio)
        sprite.scale.set(hgt * ratio, hgt, 1)
        sprite.position.set(Math.cos(a) * rad * R, y * R, Math.sin(a) * rad * R)
        sphere.add(sprite)
        nodes.push({ sprite, groups: gs, tex, mat, base: new THREE.Vector2(hgt * ratio, hgt) })
      })

      // faint structure
      const wireGeo = new THREE.SphereGeometry(R * 0.97, 28, 18)
      const wireMat = new THREE.MeshBasicMaterial({ color: '#46D3E6', wireframe: true, transparent: true, opacity: 0.05 })
      sphere.add(new THREE.Mesh(wireGeo, wireMat))
      const ringGeo = new THREE.TorusGeometry(R * 1.02, 0.004, 6, 160)
      const ringMat = new THREE.MeshBasicMaterial({ color: '#F0A63A', transparent: true, opacity: 0.35 })
      const ring = new THREE.Mesh(ringGeo, ringMat)
      ring.rotation.x = Math.PI / 2
      sphere.add(ring)

      sphere.rotation.set(0.25, 0.4, 0)

      // interaction
      let dragging = false
      let lastX = 0, lastY = 0
      let vx = 0.0022, vy = 0
      const onDown = (e: PointerEvent) => {
        dragging = true; lastX = e.clientX; lastY = e.clientY
        renderer.domElement.setPointerCapture(e.pointerId)
        el.classList.add('grabbing')
      }
      const onMove = (e: PointerEvent) => {
        if (!dragging) return
        vx = (e.clientX - lastX) * 0.006
        vy = (e.clientY - lastY) * 0.004
        sphere.rotation.y += vx
        sphere.rotation.x = Math.max(-1.1, Math.min(1.1, sphere.rotation.x + vy))
        lastX = e.clientX; lastY = e.clientY
      }
      const onUp = () => { dragging = false; el.classList.remove('grabbing') }
      const cv = renderer.domElement
      cv.addEventListener('pointerdown', onDown)
      cv.addEventListener('pointermove', onMove)
      cv.addEventListener('pointerup', onUp)
      cv.addEventListener('pointercancel', onUp)

      const resize = () => {
        const w = el.clientWidth, h = el.clientHeight
        if (!w || !h) return
        renderer.setSize(w, h)
        camera.aspect = w / h
        camera.updateProjectionMatrix()
        if (reduced) frame()
      }

      const tmp = new THREE.Vector3()
      const frame = () => {
        const act = activeRef.current
        nodes.forEach((n) => {
          sphere.updateMatrixWorld()
          tmp.setFromMatrixPosition(n.sprite.matrixWorld)
          const depth = (tmp.z + R) / (2 * R) // 0 back .. 1 front
          const on = act === -1 || n.groups.includes(act)
          const targetOp = (0.28 + 0.72 * depth) * (on ? 1 : 0.1)
          n.mat.opacity += (targetOp - n.mat.opacity) * 0.15
          const k = (0.8 + 0.3 * depth) * (act !== -1 && on ? 1.12 : 1)
          const s = n.sprite.scale.x / n.base.x
          const ns = s + (k - s) * 0.15
          n.sprite.scale.set(n.base.x * ns, n.base.y * ns, 1)
        })
        renderer.render(scene, camera)
      }

      const ro = new ResizeObserver(resize)
      ro.observe(el)
      resize()

      let raf = 0
      let running = false
      const loop = () => {
        raf = requestAnimationFrame(loop)
        if (!dragging) {
          sphere.rotation.y += vx
          vx += (0.0022 - vx) * 0.02
          vy *= 0.92
          sphere.rotation.x = Math.max(-1.1, Math.min(1.1, sphere.rotation.x + vy))
        }
        frame()
      }
      const start = () => { if (!running && !reduced) { running = true; loop() } }
      const stop = () => { running = false; cancelAnimationFrame(raf) }
      let inView = true
      const io = new IntersectionObserver(([e]) => { inView = e.isIntersecting; if (inView && !document.hidden) start(); else stop() })
      io.observe(el)
      const onVis = () => { if (document.hidden) stop(); else if (inView) start() }
      document.addEventListener('visibilitychange', onVis)
      if (reduced) frame()

      cleanup = () => {
        stop()
        io.disconnect(); ro.disconnect()
        document.removeEventListener('visibilitychange', onVis)
        cv.removeEventListener('pointerdown', onDown)
        cv.removeEventListener('pointermove', onMove)
        cv.removeEventListener('pointerup', onUp)
        cv.removeEventListener('pointercancel', onUp)
        nodes.forEach((n) => { n.tex.dispose(); n.mat.dispose() })
        wireGeo.dispose(); wireMat.dispose(); ringGeo.dispose(); ringMat.dispose()
        renderer.dispose()
        if (cv.parentNode === el) el.removeChild(cv)
      }
    }

    // wait for the mono font so the label textures are drawn with it
    const fonts = (document as Document & { fonts?: FontFaceSet }).fonts
    if (fonts?.load) {
      Promise.race([
        fonts.load('500 26px "IBM Plex Mono"'),
        new Promise((r) => setTimeout(r, 1500)),
      ]).then(init, init)
    } else init()

    return () => { disposed = true; cleanup() }
  }, [groups])

  return <div className="skill-sphere" ref={host} aria-hidden="true" />
}
