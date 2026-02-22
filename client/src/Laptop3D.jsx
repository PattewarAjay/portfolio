import { Canvas, useFrame } from '@react-three/fiber'
import { RoundedBox, PerspectiveCamera, Environment, Text } from '@react-three/drei'
import { useRef } from 'react'

function VSCodeScreen() {
  const cursorRef = useRef()
  
  useFrame((state) => {
    if (cursorRef.current) {
      cursorRef.current.material.opacity = Math.sin(state.clock.elapsedTime * 3) > 0 ? 1 : 0
    }
  })

  return (
    <group position={[0, 1.5, -1.38]} rotation={[-0.25, 0, 0]}>
      {/* Screen Background */}
      <mesh>
        <planeGeometry args={[4.2, 2.6]} />
        <meshStandardMaterial 
          color="#1e1e1e"
          emissive="#1e1e1e" 
          emissiveIntensity={0.4}
        />
      </mesh>
      
      {/* Tab Bar */}
      <mesh position={[0, 1.2, 0.01]}>
        <planeGeometry args={[4.2, 0.2]} />
        <meshStandardMaterial color="#252526" />
      </mesh>
      
      {/* Active Tab */}
      <mesh position={[-1.5, 1.2, 0.02]}>
        <planeGeometry args={[0.6, 0.2]} />
        <meshStandardMaterial color="#1e1e1e" />
      </mesh>
      
      <Text position={[-1.5, 1.2, 0.03]} fontSize={0.08} color="#ffffff">
        App.jsx
      </Text>
      
      {/* Code Lines */}
      <Text position={[-1.8, 0.8, 0.01]} fontSize={0.1} color="#569cd6" anchorX="left">
        import
      </Text>
      <Text position={[-1.5, 0.8, 0.01]} fontSize={0.1} color="#ce9178" anchorX="left">
        React
      </Text>
      
      <Text position={[-1.8, 0.6, 0.01]} fontSize={0.1} color="#c586c0" anchorX="left">
        const
      </Text>
      <Text position={[-1.5, 0.6, 0.01]} fontSize={0.1} color="#dcdcaa" anchorX="left">
        App
      </Text>
      <Text position={[-1.3, 0.6, 0.01]} fontSize={0.1} color="#ffffff" anchorX="left">
        = () =&gt; &#123;
      </Text>
      
      <Text position={[-1.6, 0.4, 0.01]} fontSize={0.1} color="#c586c0" anchorX="left">
        return
      </Text>
      <Text position={[-1.2, 0.4, 0.01]} fontSize={0.1} color="#4ec9b0" anchorX="left">
        &lt;Portfolio /&gt;
      </Text>
      
      <Text position={[-1.8, 0.2, 0.01]} fontSize={0.1} color="#ffffff" anchorX="left">
        &#125;
      </Text>
      
      {/* Blinking Cursor */}
      <mesh ref={cursorRef} position={[-0.85, 0.4, 0.01]}>
        <planeGeometry args={[0.03, 0.12]} />
        <meshBasicMaterial color="#ffffff" transparent />
      </mesh>
    </group>
  )
}

function RGBKeyboard() {
  const keysRef = useRef()
  
  useFrame((state) => {
    if (keysRef.current) {
      const hue = (state.clock.elapsedTime * 20) % 360
      keysRef.current.children.forEach((key, i) => {
        const offset = (i * 10) % 360
        const color = `hsl(${(hue + offset) % 360}, 100%, 60%)`
        key.material.emissive.setStyle(color)
      })
    }
  })

  const keys = []
  for (let row = 0; row < 5; row++) {
    for (let col = 0; col < 14; col++) {
      keys.push(
        <RoundedBox
          key={`${row}-${col}`}
          args={[0.22, 0.08, 0.22]}
          radius={0.02}
          position={[-1.5 + col * 0.25, 0.04, -0.8 + row * 0.25]}
        >
          <meshStandardMaterial 
            color="#1a1a1a"
            emissive="#00ffff"
            emissiveIntensity={0.3}
            metalness={0.8}
            roughness={0.2}
          />
        </RoundedBox>
      )
    }
  }

  return <group ref={keysRef}>{keys}</group>
}

function Laptop() {
  const laptopRef = useRef()
  
  useFrame((state) => {
    const t = state.clock.elapsedTime
    laptopRef.current.rotation.y = t * 0.25
    laptopRef.current.position.y = Math.sin(t * 0.6) * 0.15
  })

  return (
    <group ref={laptopRef}>
      {/* Laptop Base */}
      <RoundedBox args={[4.8, 0.2, 3.2]} radius={0.08} position={[0, -0.1, 0]} castShadow>
        <meshStandardMaterial 
          color="#b0b0b0" 
          metalness={0.95} 
          roughness={0.15}
        />
      </RoundedBox>
      
      {/* Keyboard Base */}
      <RoundedBox args={[4.2, 0.08, 2.6]} radius={0.04} position={[0, 0.04, 0]}>
        <meshStandardMaterial 
          color="#2a2a2a" 
          metalness={0.7} 
          roughness={0.3}
        />
      </RoundedBox>
      
      {/* RGB Keyboard */}
      <RGBKeyboard />
      
      {/* Keyboard Glow */}
      <pointLight position={[0, 0.2, 0]} intensity={1.5} color="#00ffff" distance={2} />

      {/* Screen Back */}
      <RoundedBox args={[4.8, 3, 0.2]} radius={0.08} position={[0, 1.5, -1.5]} rotation={[-0.25, 0, 0]} castShadow>
        <meshStandardMaterial 
          color="#a9a9a9" 
          metalness={0.95} 
          roughness={0.15}
        />
      </RoundedBox>
      
      {/* Screen Bezel */}
      <RoundedBox args={[4.5, 2.8, 0.08]} radius={0.05} position={[0, 1.5, -1.42]} rotation={[-0.25, 0, 0]}>
        <meshStandardMaterial 
          color="#0a0a0a" 
          metalness={0.9} 
          roughness={0.05}
        />
      </RoundedBox>

      {/* VS Code Screen */}
      <VSCodeScreen />

      {/* Screen Glow */}
      <pointLight position={[0, 1.5, -0.8]} intensity={3} color="#1e90ff" distance={4} />
      <spotLight 
        position={[0, 1.5, -1]} 
        angle={0.6} 
        penumbra={1} 
        intensity={2} 
        color="#00ffff" 
        target-position={[0, 0, 0]}
      />
      
      {/* Rim Light Glow */}
      <pointLight position={[0, 2, -2]} intensity={2} color="#8b5cf6" distance={5} />
      
      {/* Reflection Plane */}
      <mesh position={[0, -0.21, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[12, 12]} />
        <meshStandardMaterial 
          color="#000000"
          metalness={1}
          roughness={0.1}
          transparent
          opacity={0.4}
        />
      </mesh>
    </group>
  )
}

export default function Laptop3D() {
  return (
    <div className="w-[500px] h-[500px]">
      <Canvas shadows camera={{ position: [0, 2, 7], fov: 50 }}>
        <ambientLight intensity={0.3} />
        <directionalLight position={[0, 8, 5]} intensity={0.8} color="#ffffff" castShadow />
        <pointLight position={[-6, 4, 3]} intensity={2} color="#3b82f6" />
        <pointLight position={[6, 4, 3]} intensity={2} color="#8b5cf6" />
        
        <Environment preset="night" />
        
        <Laptop />
      </Canvas>
    </div>
  )
}
