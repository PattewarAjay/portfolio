import { Canvas, useFrame, useLoader } from '@react-three/fiber'
import { useRef } from 'react'
import { TextureLoader } from 'three'
import moonTexture from './assets/image.png'

function Earth() {
  const earthRef = useRef()
  const texture = useLoader(TextureLoader, moonTexture)
  
  useFrame((state) => {
    earthRef.current.rotation.y += 0.005
  })

  return (
    <group ref={earthRef}>
      {/* Moon with real texture */}
      <mesh>
        <sphereGeometry args={[2.5, 64, 64]} />
        <meshStandardMaterial 
          map={texture}
          roughness={0.9}
          metalness={0.1}
        />
      </mesh>
    </group>
  )
}

export default function Headset3D() {
  return (
    <div className="w-80 h-80">
      <Canvas camera={{ position: [0, 0, 6], fov: 50 }}>
        <ambientLight intensity={0.3} />
        <directionalLight position={[5, 3, 5]} intensity={2} />
        <pointLight position={[-5, 0, 0]} intensity={0.2} color="#ffffff" />
        <Earth />
      </Canvas>
    </div>
  )
}
