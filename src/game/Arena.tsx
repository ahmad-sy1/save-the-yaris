// Arena: vloer, licht en camera. Later: low-poly decoratie van Kenney/Quaternius.
export default function Arena() {
  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight position={[10, 20, 10]} intensity={1.2} castShadow />

      {/* Parkeerplaats */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[40, 40]} />
        <meshStandardMaterial color="#5a5f66" />
      </mesh>

      {/* Witte parkeervak-lijnen */}
      {[-6, -2, 2, 6].map((x) => (
        <mesh key={x} position={[x, 0.01, -8]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.2, 4]} />
          <meshStandardMaterial color="white" />
        </mesh>
      ))}
    </>
  );
}
