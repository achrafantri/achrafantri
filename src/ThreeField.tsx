import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export default function ThreeField() {
  const host = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = host.current
    if (!el) return
    const scene = new THREE.Scene()
    scene.background = new THREE.Color('#061321')
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100)
    camera.position.set(0, 0.1, 7.2)
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.7))
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.setSize(el.clientWidth, el.clientHeight)
    el.appendChild(renderer.domElement)
    const group = new THREE.Group()
    scene.add(group)
    const globeGeo = new THREE.SphereGeometry(1.48, 64, 48)
    const globe = new THREE.Mesh(globeGeo, new THREE.MeshStandardMaterial({ color: '#0b3850', metalness: .62, roughness: .3, wireframe: true, transparent: true, opacity: .6 }))
    group.add(globe)
    const inner = new THREE.Mesh(new THREE.SphereGeometry(1.43, 48, 36), new THREE.MeshStandardMaterial({ color: '#0a2336', metalness: .35, roughness: .5, transparent: true, opacity: .55 }))
    group.add(inner)
    const points: number[] = []
    for (let i = 0; i < 850; i++) {
      const y = 1 - (i / 849) * 2
      const radius = Math.sqrt(1 - y * y)
      const a = Math.PI * (3 - Math.sqrt(5)) * i
      points.push(Math.cos(a) * radius * 1.5, y * 1.5, Math.sin(a) * radius * 1.5)
    }
    const dotsGeo = new THREE.BufferGeometry()
    dotsGeo.setAttribute('position', new THREE.Float32BufferAttribute(points, 3))
    const dots = new THREE.Points(dotsGeo, new THREE.PointsMaterial({ color: '#6ce8e0', size: .018, transparent: true, opacity: .9 }))
    group.add(dots)
    const orbitMat = new THREE.MeshBasicMaterial({ color: '#59dce8', transparent: true, opacity: .7 })
    const orbit = new THREE.Mesh(new THREE.TorusGeometry(2.12, .008, 8, 180), orbitMat)
    orbit.rotation.set(.8, .15, -.35); group.add(orbit)
    const orbit2 = new THREE.Mesh(new THREE.TorusGeometry(2.35, .005, 8, 180), new THREE.MeshBasicMaterial({ color: '#a58cff', transparent: true, opacity: .5 }))
    orbit2.rotation.set(1.3, -.5, .45); group.add(orbit2)
    const satellite = new THREE.Group()
    const body = new THREE.Mesh(new THREE.BoxGeometry(.17, .17, .17), new THREE.MeshStandardMaterial({ color: '#d9faff', metalness: .8, roughness: .2 }))
    satellite.add(body)
    const panelMat = new THREE.MeshStandardMaterial({ color: '#2385ad', metalness: .6, roughness: .25, emissive: '#0b3850' })
    const p1 = new THREE.Mesh(new THREE.BoxGeometry(.42, .015, .2), panelMat); p1.position.x = -.3; satellite.add(p1)
    const p2 = p1.clone(); p2.position.x = .3; satellite.add(p2)
    satellite.position.set(2.05, .45, .35); group.add(satellite)
    scene.add(new THREE.AmbientLight('#9edfff', 1.35))
    const key = new THREE.PointLight('#56dce8', 22, 12); key.position.set(3, 3, 4); scene.add(key)
    const violet = new THREE.PointLight('#8c72ff', 12, 10); violet.position.set(-3, -2, 2); scene.add(violet)
    let targetX = 0, targetY = 0, frame = 0
    const onMove = (e: PointerEvent) => { const r = el.getBoundingClientRect(); targetY = ((e.clientX-r.left)/r.width-.5)*.5; targetX = ((e.clientY-r.top)/r.height-.5)*.35 }
    const onLeave = () => { targetX = 0; targetY = 0 }
    el.addEventListener('pointermove', onMove); el.addEventListener('pointerleave', onLeave)
    const resize = () => { if (!el) return; const w = el.clientWidth, h = el.clientHeight; camera.aspect = w / h; camera.updateProjectionMatrix(); renderer.setSize(w,h) }
    const observer = new ResizeObserver(resize); observer.observe(el)
    let raf = 0
    const animate = () => { raf = requestAnimationFrame(animate); frame += .003; group.rotation.y = frame * .55 + targetY; group.rotation.x += (targetX-group.rotation.x)*.035; satellite.position.set(Math.cos(frame)*2.12, Math.sin(frame*1.3)*.6, Math.sin(frame)*2.12); satellite.lookAt(0,0,0); renderer.render(scene,camera) }
    animate()
    return () => { cancelAnimationFrame(raf); observer.disconnect(); el.removeEventListener('pointermove',onMove); el.removeEventListener('pointerleave',onLeave); renderer.dispose(); globeGeo.dispose(); dotsGeo.dispose(); el.removeChild(renderer.domElement) }
  }, [])
  return <div className="three-field" ref={host} aria-label="Globe 3D interactif représentant les données et la recherche">
    <div className="three-field-hud"><span>LIVE 3D ENVIRONMENT</span><b>EARTH OBSERVATION / DATA INTELLIGENCE</b><small>Déplacez le curseur pour explorer</small></div>
    <div className="three-field-coords">36° 48′ N<br/>10° 10′ E</div>
  </div>
}
