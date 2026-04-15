import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { EffectComposer, Bloom } from '@react-three/postprocessing'
import * as THREE from 'three'
import { useStore } from '../store/useStore'

export default function OceanCanvas() {
  const cableRef = useRef<THREE.Mesh>(null)
  const particlesRef = useRef<THREE.Points>(null)
  const lightRef = useRef<THREE.PointLight>(null)
  const { depth } = useStore()
  
  const particlePositions = useMemo(() => {
    const positions = new Float32Array(3000 * 3)
    for (let i = 0; i < 3000; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 100
      positions[i * 3 + 1] = -(Math.random() * 800)
      positions[i * 3 + 2] = (Math.random() - 0.5) * 100
    }
    return positions
  }, [])
  
  const particleData = useMemo(() => {
    return Array.from({ length: 3000 }, () => ({
      phase: Math.random() * Math.PI * 2,
      speed: 0.5 + Math.random() * 0.5,
      drift: (Math.random() - 0.5) * 0.02,
    }))
  }, [])
  
  const particleGeometry = useMemo(() => {
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3))
    return geo
  }, [particlePositions])
  
  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    
    if (cableRef.current) {
      cableRef.current.position.y = -780 + Math.sin(t * 0.5) * 0.5
      cableRef.current.rotation.x = t * 0.1
    }
    
    if (particlesRef.current) {
      const positions = particlesRef.current.geometry.attributes.position.array as Float32Array
      for (let i = 0; i < 3000; i++) {
        const data = particleData[i]
        positions[i * 3] += Math.sin(t * data.speed + data.phase) * data.drift
        positions[i * 3 + 1] += Math.sin(t * 0.5 + data.phase) * 0.02
        if (positions[i * 3 + 1] > 10) {
          positions[i * 3 + 1] = -800
        }
      }
      particlesRef.current.geometry.attributes.position.needsUpdate = true
    }
    
    if (lightRef.current) {
      lightRef.current.intensity = 1 + Math.sin(t * 2) * 0.3
    }
  })
  
  const getFogColor = () => {
    if (depth < 200) return '#071428'
    if (depth < 1000) return '#031528'
    if (depth < 3000) return '#010810'
    return '#000000'
  }
  
  return (
    <>
      <fog attach="fog" args={[getFogColor(), 5, 30]} />
      
      <ambientLight intensity={0.02} color="#001020" />
      <pointLight ref={lightRef} position={[0, 5, 0]} intensity={2} color="#00E8D5" distance={40} />
      
      <mesh position={[0, 10, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[100, 100]} />
        <meshBasicMaterial
          color="#00E8D5"
          transparent
          opacity={depth < 200 ? 0.15 : 0.02}
          side={THREE.DoubleSide}
        />
      </mesh>
      
      <points ref={particlesRef} geometry={particleGeometry}>
        <pointsMaterial
          size={0.3}
          color="#00E8D5"
          transparent
          opacity={0.6}
          sizeAttenuation
        />
      </points>
      
      <mesh ref={cableRef} position={[0, -780, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.05, 0.05, 80, 16]} />
        <meshStandardMaterial
          color="#001515"
          emissive="#00E8D5"
          emissiveIntensity={0.8}
          roughness={0.2}
        />
      </mesh>
      
      <mesh position={[0, -800, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[200, 200]} />
        <meshStandardMaterial
          color="#020204"
          roughness={1}
          metalness={0}
        />
      </mesh>
      
      <EffectComposer>
        <Bloom 
          intensity={0.8} 
          luminanceThreshold={0.4} 
          luminanceSmoothing={0.9} 
        />
      </EffectComposer>
    </>
  )
}