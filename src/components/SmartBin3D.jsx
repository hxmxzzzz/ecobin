import { Suspense, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Sparkles, ContactShadows } from '@react-three/drei'

function Bin() {
  const group = useRef(null)
  const ring = useRef(null)
  const scanRing = useRef(null)

  useFrame((state, delta) => {
    if (group.current) group.current.rotation.y += delta * 0.28
    if (scanRing.current) {
      scanRing.current.position.y = -0.9 + ((state.clock.elapsedTime * 0.6) % 1.8)
      const t = scanRing.current.position.y
      scanRing.current.material.opacity = 0.85 - Math.abs(t) / 1.8
    }
    if (ring.current) ring.current.rotation.z -= delta * 0.4
  })

  return (
    <group ref={group}>
      {/* bin body */}
      <mesh position={[0, -0.1, 0]}>
        <cylinderGeometry args={[0.78, 0.62, 1.9, 8, 1]} />
        <meshStandardMaterial
          color="#0c1613"
          metalness={0.6}
          roughness={0.25}
          emissive="#0c2a1c"
          emissiveIntensity={0.3}
        />
      </mesh>
      {/* lid */}
      <mesh position={[0, 0.92, 0]}>
        <cylinderGeometry args={[0.86, 0.86, 0.16, 8]} />
        <meshStandardMaterial color="#132420" metalness={0.7} roughness={0.2} />
      </mesh>
      {/* front sensor panel */}
      <mesh position={[0, 0.15, 0.72]} rotation={[0, 0, 0]}>
        <planeGeometry args={[0.5, 0.7]} />
        <meshStandardMaterial
          color="#04120c"
          emissive="#2ECC71"
          emissiveIntensity={0.9}
          toneMapped={false}
        />
      </mesh>
      {/* orbiting ring */}
      <mesh ref={ring} rotation={[Math.PI / 2.4, 0, 0]}>
        <torusGeometry args={[1.35, 0.006, 8, 64]} />
        <meshBasicMaterial color="#00E5FF" toneMapped={false} transparent opacity={0.55} />
      </mesh>
      {/* scanning band */}
      <mesh ref={scanRing} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.82, 0.012, 8, 48]} />
        <meshBasicMaterial color="#2ECC71" toneMapped={false} transparent opacity={0.8} />
      </mesh>
    </group>
  )
}

export default function SmartBin3D() {
  return (
    <div className="h-full w-full" data-cursor="hover">
      <Canvas
        camera={{ position: [2.6, 1.4, 3.4], fov: 42 }}
        dpr={[1, 1.8]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.5} />
        <pointLight position={[3, 4, 3]} intensity={26} color="#2ECC71" />
        <pointLight position={[-3, -2, -3]} intensity={18} color="#00E5FF" />
        <Suspense fallback={null}>
          <Float speed={1.4} rotationIntensity={0.25} floatIntensity={0.9}>
            <Bin />
          </Float>
          <Sparkles count={40} scale={[4, 3, 4]} size={2.5} speed={0.35} color="#4ade9a" opacity={0.6} />
          <ContactShadows position={[0, -1.35, 0]} opacity={0.45} scale={6} blur={2.4} far={2} color="#000000" />
        </Suspense>
      </Canvas>
    </div>
  )
}
