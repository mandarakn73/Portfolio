import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import Box from '@mui/material/Box'
import { useTheme } from '@mui/material/styles'
import useMediaQuery from '@mui/material/useMediaQuery'
import { shapeBuilders } from './particleShapes.js'

const ids = Object.keys(shapeBuilders)

/** Full-screen 3D particle field behind the page. Purely decorative. */
export default function ParticleStage({ active }) {
  const mount = useRef(null)
  const activeRef = useRef(active)
  const materialRef = useRef(null)
  const theme = useTheme()
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)', { noSsr: true })

  useEffect(() => {
    activeRef.current = active
  }, [active])

  useEffect(() => {
    const host = mount.current
    let renderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' })
    } catch {
      return undefined // No WebGL: the page works without the background.
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    host.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 50)
    camera.position.z = 9

    const count = window.innerWidth < 900 ? 2200 : 5000
    const shapes = Object.fromEntries(ids.map((id) => [id, shapeBuilders[id](count)]))
    const positions = new Float32Array(shapes.home)
    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    const material = new THREE.PointsMaterial({ size: 0.035, transparent: true, depthWrite: false })
    materialRef.current = material
    const points = new THREE.Points(geometry, material)
    scene.add(points)

    let home = 0
    const resize = () => {
      const { clientWidth: w, clientHeight: h } = host
      renderer.setSize(w, h)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      // On wide screens the shape sits to the right of the text.
      const halfWidth = Math.tan(THREE.MathUtils.degToRad(22.5)) * camera.position.z * camera.aspect
      home = w >= 900 ? halfWidth * 0.48 : 0
      points.scale.setScalar(w >= 900 ? 1 : Math.min(1, halfWidth / 2.4))
    }
    resize()

    const pointer = { x: 0, y: 0 }
    const onPointer = (e) => {
      pointer.x = e.clientX / window.innerWidth - 0.5
      pointer.y = e.clientY / window.innerHeight - 0.5
    }
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', onPointer, { passive: true })

    let frame
    let last = performance.now()
    let spin = 0
    const render = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      const target = shapes[activeRef.current] || shapes.home
      const ease = reduced ? 1 : 1 - Math.exp(-dt * 3.2)
      for (let i = 0; i < positions.length; i += 1) positions[i] += (target[i] - positions[i]) * ease
      geometry.attributes.position.needsUpdate = true
      if (!reduced) spin += dt
      // A gentle sway, so shapes such as the cup and network stay readable.
      points.rotation.y = Math.sin(spin * 0.35) * 0.45 + pointer.x * 0.6
      points.rotation.x = 0.18 + pointer.y * 0.3
      points.position.x += (home - points.position.x) * ease
      renderer.render(scene, camera)
      frame = requestAnimationFrame(render)
    }
    frame = requestAnimationFrame(render)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onPointer)
      geometry.dispose()
      material.dispose()
      renderer.dispose()
      renderer.domElement.remove()
      materialRef.current = null
    }
  }, [reduced])

  useEffect(() => {
    materialRef.current?.color.set(theme.palette.primary.main)
    if (materialRef.current) materialRef.current.opacity = theme.palette.mode === 'dark' ? 0.85 : 0.7
  }, [theme, reduced])

  return (
    <Box
      ref={mount}
      aria-hidden="true"
      sx={{ position: 'fixed', inset: 0, zIndex: -1, pointerEvents: 'none', opacity: { xs: 0.4, md: 1 } }}
    />
  )
}
