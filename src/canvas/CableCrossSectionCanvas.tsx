// this canvas is barely doing anything now, just a placeholder
export default function CableCrossSectionCanvas() {
  return (
    <>
      {/* bare minimum lighting so its not pitch black */}
      <ambientLight intensity={0.3} />
      <pointLight position={[0, 5, 5]} intensity={0.2} color="#00E8D5" />
      
      {/* this plane is just so the canvas isnt empty */}
      <mesh>
        <planeGeometry args={[10, 10]} />
        <meshBasicMaterial color="#030D1E" transparent opacity={0.8} />
      </mesh>
    </>
  )
}