import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { EffectComposer, Bloom } from '@react-three/postprocessing'
import * as THREE from 'three'

export default function CableShipCanvas() {
  const shipRef = useRef<THREE.Group>(null)
  const drumRef = useRef<THREE.Mesh>(null)
  const cableRef = useRef<THREE.Mesh>(null)
  
  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    
    if (shipRef.current) {
      shipRef.current.position.y = Math.sin(t * 0.5) * 0.1
      shipRef.current.rotation.z = Math.sin(t * 0.3) * 0.02
    }
    
    if (drumRef.current) {
      drumRef.current.rotation.x = t * 0.5
    }
    
    if (cableRef.current) {
      cableRef.current.scale.y = 1 + Math.sin(t * 2) * 0.1
    }
  })
  
  return (
    <>
      <ambientLight intensity={0.3} />
      <directionalLight position={[5, 10, 5]} intensity={1} color="#ffffff" />
      <pointLight position={[0, 5, 0]} intensity={0.5} color="#00E8D5" />
      
      <OrbitControls 
        enableZoom 
        enablePan={false}
        minDistance={5}
        maxDistance={20}
        autoRotate
        autoRotateSpeed={0.3}
      />
      
      <group ref={shipRef} position={[0, 0, 0]}>
        <mesh position={[0, 0.5, 0]}>
          <boxGeometry args={[4, 1, 2]} />
          <meshStandardMaterial color="#1a1a2e" roughness={0.8} />
        </mesh>
        
        <mesh position={[-1, 1.2, 0]}>
          <boxGeometry args={[1.5, 1.5, 1.5]} />
          <meshStandardMaterial color="#1a1a2e" roughness={0.8} />
        </mesh>
        
        <mesh position={[1.5, 0.8, 0]}>
          <cylinderGeometry args={[0.8, 0.8, 1, 32]} />
          <meshStandardMaterial color="#2a2a4e" roughness={0.5} />
        </mesh>
        
        <mesh ref={drumRef} position={[2, 0.5, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.6, 0.6, 0.5, 32]} />
          <meshStandardMaterial color="#3a3a5e" roughness={0.3} metalness={0.5} />
        </mesh>
        
        <mesh position={[2, -0.5, 0]} rotation={[0.2, 0, 0]}>
          <cylinderGeometry args={[0.05, 0.05, 4, 8]} />
          <meshStandardMaterial 
            color="#00E8D5" 
            emissive="#00E8D5"
            emissiveIntensity={0.5}
          />
        </mesh>
        
        <mesh ref={cableRef} position={[3, -2, 0]}>
          <cylinderGeometry args={[0.03, 0.03, 3, 8]} />
          <meshStandardMaterial 
            color="#00E8D5" 
            emissive="#00E8D5"
            emissiveIntensity={0.8}
          />
        </mesh>
      </group>
      
      <mesh position={[0, -3, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[50, 50]} />
        <meshStandardMaterial color="#001020" roughness={1} />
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