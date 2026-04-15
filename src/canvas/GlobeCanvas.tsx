import { useRef, useMemo, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { EffectComposer, Bloom } from '@react-three/postprocessing'
import * as THREE from 'three'
import { useStore } from '../store/useStore'

const CABLE_ROUTES = [
  { id: 'marea', points: [[-74, 40], [-10, 35], [-5, 36]] },
  { id: 'seamewe3', points: [[-118, 34], [100, 30], [103, 1]] },
  { id: 'jupiter', points: [[-122, 37], [140, 35], [140, 36]] },
]

function latLonToXYZ(lat: number, lon: number, radius: number): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180)
  const theta = (lon + 180) * (Math.PI / 180)
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  )
}

interface DataPacketProps {
  curve: THREE.CatmullRomCurve3
  speed: number
}

function DataPacket({ curve, speed }: DataPacketProps) {
  const meshRef = useRef<THREE.Mesh>(null)
  const [t, setT] = useState(Math.random())
  
  useFrame((_, delta) => {
    if (!meshRef.current) return
    const newT = (t + delta * speed * 0.1) % 1
    setT(newT)
    const pos = curve.getPointAt(newT)
    meshRef.current.position.copy(pos)
  })
  
  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[0.015, 8, 8]} />
      <meshBasicMaterial color="#00E8D5" />
    </mesh>
  )
}

export default function GlobeCanvas() {
  const globeRef = useRef<THREE.Mesh>(null)
  const atmosphereRef = useRef<THREE.Mesh>(null)
  const { selectedCable } = useStore()
  
  const cableCurves = useMemo(() => {
    return CABLE_ROUTES.map(cable => {
      const points = cable.points.map(([lon, lat]: number[]) => latLonToXYZ(lat, lon, 3))
      return new THREE.CatmullRomCurve3(points)
    })
  }, [])
  
  const packetSpeeds = useMemo(() => {
    return CABLE_ROUTES.map(() => 0.3 + Math.random() * 0.5)
  }, [])
  
  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    
    if (globeRef.current) {
      globeRef.current.rotation.y = t * 0.02
    }
  })
  
  return (
    <>
      <ambientLight intensity={0.2} />
      <directionalLight position={[5, 3, 5]} intensity={1} />
      
      <OrbitControls 
        enableZoom 
        enablePan={false}
        minDistance={4}
        maxDistance={10}
        autoRotate
        autoRotateSpeed={0.5}
      />
      
      <mesh ref={globeRef}>
        <sphereGeometry args={[3, 64, 64]} />
        <meshStandardMaterial
          color="#0A2040"
          emissive="#001020"
          emissiveIntensity={0.3}
          roughness={0.8}
          metalness={0.2}
        />
      </mesh>
      
      <mesh ref={atmosphereRef} scale={1.02}>
        <sphereGeometry args={[3, 32, 32]} />
        <meshBasicMaterial
          color="#2B7FFF"
          transparent
          opacity={0.08}
          side={THREE.BackSide}
        />
      </mesh>
      
      {cableCurves.map((curve, index) => {
        const cable = CABLE_ROUTES[index]
        const isSelected = selectedCable === cable.id
        
        return (
          <group key={cable.id}>
            <mesh>
              <tubeGeometry args={[curve, 64, 0.008, 8, false]} />
              <meshBasicMaterial
                color={isSelected ? "#00E8D5" : "#003D36"}
                transparent
                opacity={isSelected ? 1 : 0.5}
              />
            </mesh>
            <DataPacket curve={curve} speed={packetSpeeds[index]} />
          </group>
        )
      })}
      
      {[0, 1, 2, 3, 4].map((i) => {
        const angle = (i / 5) * Math.PI * 2
        return (
          <mesh key={i} position={[Math.cos(angle) * 3.05, Math.sin(angle * 2) * 0.1, Math.sin(angle) * 3.05]}>
            <sphereGeometry args={[0.02, 8, 8]} />
            <meshBasicMaterial color="#00E8D5" />
          </mesh>
        )
      })}
      
      <EffectComposer>
        <Bloom 
          intensity={0.6} 
          luminanceThreshold={0.5} 
          luminanceSmoothing={0.9} 
        />
      </EffectComposer>
    </>
  )
}