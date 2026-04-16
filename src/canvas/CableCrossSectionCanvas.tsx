// Cable anatomy view - minimal 3D canvas
export default function CableCrossSectionCanvas() {
  return (
    <>
      {/* Basic lighting setup */}
      <ambientLight intensity={0.3} />
      <pointLight position={[0, 5, 5]} intensity={0.2} color="#00E8D5" />
      
      {/* Background plane */}
      <mesh>
        <planeGeometry args={[10, 10]} />
        <meshBasicMaterial color="#030D1E" transparent opacity={0.8} />
      </mesh>
    </>
  )
}