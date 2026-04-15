import { useRef, useMemo, useState, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import { EffectComposer, Bloom } from '@react-three/postprocessing'
import * as THREE from 'three'

export default function HeroCanvas() {
  const earthRef = useRef<THREE.Mesh>(null)
  const atmosphereRef = useRef<THREE.Mesh>(null)
  const starsRef = useRef<THREE.Points>(null)
  const pingRef = useRef<THREE.Mesh>(null)
  const [showPing, setShowPing] = useState(false)
  
  const starPositions = useMemo(() => {
    const positions = new Float32Array(8000 * 3)
    for (let i = 0; i < 8000; i++) {
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      const r = 50 + Math.random() * 50
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      positions[i * 3 + 1] = r * Math.cos(phi)
      positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta)
    }
    return positions
  }, [])
  
  useEffect(() => {
    const timer = setTimeout(() => setShowPing(true), 5000)
    return () => clearTimeout(timer)
  }, [])
  
  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    
    if (earthRef.current) {
      earthRef.current.rotation.y = t * 0.05
      earthRef.current.rotation.x = Math.sin(t * 0.02) * 0.05
    }
    
    if (atmosphereRef.current) {
      atmosphereRef.current.rotation.y = t * 0.03
    }
    
    if (starsRef.current) {
      starsRef.current.rotation.y = t * 0.01
    }
    
    if (pingRef.current && showPing) {
      const mat = pingRef.current.material as THREE.MeshBasicMaterial
      mat.opacity = 0.5 + Math.sin(t * 3) * 0.3
      pingRef.current.scale.setScalar(1 + Math.sin(t * 3) * 0.3)
    }
  })
  
  const starGeometry = useMemo(() => {
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3))
    return geo
  }, [starPositions])
  
  return (
    <>
      <ambientLight intensity={0.1} />
      
      <directionalLight position={[-3, 2, 5]} intensity={1.5} color="#ffffff" />
      <pointLight position={[3, -2, -5]} intensity={0.5} color="#00E8D5" />
      
      <points ref={starsRef} geometry={starGeometry}>
        <pointsMaterial
          size={0.15}
          color="#ffffff"
          transparent
          opacity={0.8}
          sizeAttenuation
        />
      </points>
      
      <mesh ref={earthRef}>
        <sphereGeometry args={[2.5, 64, 64]} />
        <meshStandardMaterial
          color="#0A2040"
          emissive="#001020"
          emissiveIntensity={0.3}
          roughness={0.8}
          metalness={0.1}
        />
      </mesh>
      
      <mesh ref={atmosphereRef} scale={1.04}>
        <sphereGeometry args={[2.5, 64, 64]} />
        <meshBasicMaterial
          color="#00E8D5"
          transparent
          opacity={0.08}
          side={THREE.BackSide}
        />
      </mesh>
      
      <mesh position={[1.2, 0.8, 1.8]}>
        <sphereGeometry args={[0.05, 16, 16]} />
        <meshBasicMaterial color="#00E8D5" />
      </mesh>
      
      {showPing && (
        <group position={[1.2, 0.8, 1.8]}>
          <mesh ref={pingRef}>
            <sphereGeometry args={[0.08, 16, 16]} />
            <meshBasicMaterial 
              color="#00E8D5" 
              transparent 
              opacity={0.8}
            />
          </mesh>
          <mesh scale={1.5}>
            <sphereGeometry args={[0.08, 16, 16]} />
            <meshBasicMaterial 
              color="#00E8D5" 
              transparent 
              opacity={0.3}
              wireframe
            />
          </mesh>
        </group>
      )}
      
      <mesh scale={1.02}>
        <sphereGeometry args={[2.55, 32, 32]} />
        <meshBasicMaterial
          color="#2B7FFF"
          transparent
          opacity={0.05}
          side={THREE.BackSide}
        />
      </mesh>
      
      <EffectComposer>
        <Bloom 
          intensity={0.5} 
          luminanceThreshold={0.6} 
          luminanceSmoothing={0.9} 
        />
      </EffectComposer>
    </>
  )
}