import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Edges } from '@react-three/drei'
import * as THREE from 'three'

// Floating comic panel slab with crisp ink edges and slow 3D depth drift
function ComicSlab({ position, rotation, size, color, speed = 1.2, mouseRef }) {
  const meshRef = useRef()
  const basePos = useMemo(() => new THREE.Vector3(...position), [position])

  useFrame((state) => {
    if (!meshRef.current) return
    const t = state.clock.elapsedTime
    const mx = mouseRef.current.x
    const my = mouseRef.current.y
    const depthFactor = (position[2] + 4) * 0.14

    meshRef.current.position.x = THREE.MathUtils.lerp(
      meshRef.current.position.x,
      basePos.x + mx * depthFactor,
      0.06
    )
    meshRef.current.position.y = THREE.MathUtils.lerp(
      meshRef.current.position.y,
      basePos.y + Math.sin(t * 0.7 + position[0]) * 0.14 - my * depthFactor,
      0.06
    )
    meshRef.current.rotation.x = rotation[0] + my * 0.12 + Math.sin(t * 0.4) * 0.04
    meshRef.current.rotation.y = rotation[1] + mx * 0.18 + Math.cos(t * 0.35) * 0.05
  })

  return (
    <Float speed={speed} rotationIntensity={0.22} floatIntensity={0.3}>
      <mesh ref={meshRef} position={position} rotation={rotation}>
        <boxGeometry args={size} />
        <meshStandardMaterial color={color} roughness={0.35} metalness={0.18} />
        <Edges threshold={15} color="#111111" lineWidth={2} />
      </mesh>
    </Float>
  )
}

// Perspective comic grid floor receding into darkness
function PerspectiveGrid({ mouseRef }) {
  const gridRef = useRef()

  useFrame(() => {
    if (!gridRef.current) return
    gridRef.current.rotation.z = THREE.MathUtils.lerp(
      gridRef.current.rotation.z,
      mouseRef.current.x * 0.03,
      0.05
    )
  })

  return (
    <group ref={gridRef} position={[0, -2.55, -2.5]} rotation={[Math.PI * 0.06, 0, 0]}>
      <gridHelper args={[32, 26, '#315BFF', '#242424']} />
    </group>
  )
}

// Atmospheric halftone/spark particles floating across Z planes
function StarParticles({ count = 110 }) {
  const pointsRef = useRef()

  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3)
    const col = new Float32Array(count * 3)
    const palette = [
      new THREE.Color('#FFE500'),
      new THREE.Color('#F5F0E6'),
      new THREE.Color('#FF4D36'),
      new THREE.Color('#315BFF'),
    ]
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 16
      pos[i * 3 + 1] = (Math.random() - 0.5) * 9
      pos[i * 3 + 2] = (Math.random() - 0.5) * 8 - 1.5
      const c = palette[i % palette.length]
      col[i * 3] = c.r
      col[i * 3 + 1] = c.g
      col[i * 3 + 2] = c.b
    }
    return { positions: pos, colors: col }
  }, [count])

  useFrame((state) => {
    if (!pointsRef.current) return
    pointsRef.current.rotation.y = state.clock.elapsedTime * 0.018
    pointsRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.12) * 0.04
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-color" count={count} array={colors} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.055} vertexColors transparent opacity={0.8} sizeAttenuation />
    </points>
  )
}

// Rotating orbital ring framing the portrait stage in 3D space
function OrbitalFrame({ mouseRef }) {
  const ringRef = useRef()

  useFrame((state) => {
    if (!ringRef.current) return
    const t = state.clock.elapsedTime
    ringRef.current.rotation.z = t * 0.12
    ringRef.current.rotation.y = THREE.MathUtils.lerp(
      ringRef.current.rotation.y,
      mouseRef.current.x * 0.25 - 0.22,
      0.06
    )
    ringRef.current.rotation.x = THREE.MathUtils.lerp(
      ringRef.current.rotation.x,
      mouseRef.current.y * 0.18 + 0.18,
      0.06
    )
  })

  return (
    <group ref={ringRef} position={[2.25, 0.15, -1.3]}>
      <mesh>
        <torusGeometry args={[2.15, 0.028, 12, 72]} />
        <meshStandardMaterial color="#FFE500" emissive="#FFE500" emissiveIntensity={0.35} />
      </mesh>
      <mesh rotation={[Math.PI / 3, 0.4, 0]}>
        <torusGeometry args={[2.5, 0.018, 10, 64]} />
        <meshStandardMaterial color="#315BFF" emissive="#315BFF" emissiveIntensity={0.45} />
      </mesh>
    </group>
  )
}

function SceneContent({ mouseRef }) {
  const spotRef = useRef()

  useFrame(() => {
    if (!spotRef.current) return
    spotRef.current.position.x = THREE.MathUtils.lerp(
      spotRef.current.position.x,
      mouseRef.current.x * 4,
      0.07
    )
    spotRef.current.position.y = THREE.MathUtils.lerp(
      spotRef.current.position.y,
      mouseRef.current.y * 2.5 + 1,
      0.07
    )
  })

  return (
    <>
      <fog attach="fog" args={['#111111', 6.5, 16]} />
      <ambientLight intensity={0.45} />
      <directionalLight position={[4, 5, 5]} intensity={1.3} color="#F5F0E6" />
      <pointLight position={[-4, 2, 2]} intensity={3.2} color="#315BFF" distance={14} />
      <pointLight position={[4, -2, 2]} intensity={2.6} color="#FF4D36" distance={12} />
      <pointLight ref={spotRef} position={[0, 1, 3]} intensity={2.4} color="#FFE500" distance={10} />

      <PerspectiveGrid mouseRef={mouseRef} />
      <StarParticles count={110} />
      <OrbitalFrame mouseRef={mouseRef} />

      {/* Layered 3D comic geometry slabs at varied depths */}
      <ComicSlab
        position={[-4.2, 2.0, -2.1]}
        rotation={[0.3, 0.4, -0.2]}
        size={[1.15, 0.72, 0.14]}
        color="#FFE500"
        speed={1.3}
        mouseRef={mouseRef}
      />
      <ComicSlab
        position={[-3.7, -1.65, -1.2]}
        rotation={[-0.25, 0.5, 0.18]}
        size={[0.85, 0.85, 0.16]}
        color="#FF4D36"
        speed={1.1}
        mouseRef={mouseRef}
      />
      <ComicSlab
        position={[4.6, 2.2, -1.8]}
        rotation={[0.2, -0.45, 0.28]}
        size={[0.92, 1.25, 0.14]}
        color="#315BFF"
        speed={1.4}
        mouseRef={mouseRef}
      />
      <ComicSlab
        position={[4.85, -1.75, -0.9]}
        rotation={[-0.3, -0.35, -0.22]}
        size={[1.05, 0.62, 0.14]}
        color="#F5F0E6"
        speed={1.0}
        mouseRef={mouseRef}
      />
      <ComicSlab
        position={[0.1, 2.65, -2.9]}
        rotation={[0.45, 0.15, -0.1]}
        size={[0.65, 0.65, 0.14]}
        color="#FF4D36"
        speed={1.5}
        mouseRef={mouseRef}
      />
    </>
  )
}

export default function HeroScene3D({ mouseRef }) {
  return (
    <div className="hero__canvas" aria-hidden="true">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 7.2], fov: 42 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <SceneContent mouseRef={mouseRef} />
      </Canvas>
    </div>
  )
}
