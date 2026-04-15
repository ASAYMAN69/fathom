import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { EffectComposer, Bloom } from '@react-three/postprocessing'
import * as THREE from 'three'

export default function FloorCanvas() {
  const cableRef = useRef<THREE.Mesh>(null)
  const creatureRef = useRef<THREE.Group>(null)
  
  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    
    if (cableRef.current) {
      cableRef.current.position.x = Math.sin(t * 0.2) * 0.5
    }
    
    if (creatureRef.current) {
      creatureRef.current.position.x = Math.sin(t * 0.3) * 10
      creatureRef.current.position.y = -750 + Math.sin(t * 0.5) * 2
      creatureRef.current.position.z = Math.cos(t * 0.3) * 10
    }
  })
  
  return (
    <>
      <ambientLight intensity={0.02} color="#001020" />
      <pointLight position={[0, -750, 0]} intensity={1} color="#00E8D5" distance={20} />
      
      <mesh ref={cableRef} position={[0, -780, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.03, 0.03, 50, 8]} />
        <meshStandardMaterial
          color="#001020"
          emissive="#00E8D5"
          emissiveIntensity={0.8}
          roughness={0.2}
        />
      </mesh>
      
      <mesh position={[0, -800, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[100, 100]} />
        <meshStandardMaterial
          color="#010204"
          roughness={1}
          metalness={0}
        />
      </mesh>
      
      <group ref={creatureRef}>
        <mesh position={[0, 0, 0]}>
          <sphereGeometry args={[0.3, 16, 16]} />
          <meshBasicMaterial color="#00E8D5" transparent opacity={0.8} />
        </mesh>
        <mesh position={[0.4, 0.2, 0]}>
          <sphereGeometry args={[0.15, 8, 8]} />
          <meshBasicMaterial color="#00E8D5" transparent opacity={0.6} />
        </mesh>
        <mesh position={[-0.4, 0.2, 0]}>
          <sphereGeometry args={[0.15, 8, 8]} />
          <meshBasicMaterial color="#00E8D5" transparent opacity={0.6} />
        </mesh>
        <pointLight position={[0, 0, 0]} intensity={0.5} color="#00E8D5" distance={5} />
      </group>
      
      <fog attach="fog" args={['#000000', 10, 50]} />
      
      <EffectComposer>
        <Bloom 
          intensity={1.0} 
          luminanceThreshold={0.3} 
          luminanceSmoothing={0.9} 
        />
      </EffectComposer>
    </>
  )
}