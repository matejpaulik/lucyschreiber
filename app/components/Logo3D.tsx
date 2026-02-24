"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, ContactShadows } from "@react-three/drei";
import * as THREE from "three";

// Geometric Rose Logo Shape
function LogoGeometry() {
  const meshRef = useRef<THREE.Group>(null);
  const innerMeshRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (meshRef.current) {
      // Gentle floating rotation
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.1;
      meshRef.current.rotation.x = Math.cos(state.clock.elapsedTime * 0.2) * 0.05;
    }
    if (innerMeshRef.current) {
      // Inner parts rotate slightly differently
      innerMeshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.15;
    }
  });

  // Gold material
  const goldMaterial = useMemo(() => {
    return new THREE.MeshStandardMaterial({
      color: 0xD4AF37,
      metalness: 1.0,
      roughness: 0.15,
      emissive: 0x8B6914,
      emissiveIntensity: 0.1,
    });
  }, []);

  // Brighter gold for edges
  const edgeMaterial = useMemo(() => {
    return new THREE.MeshStandardMaterial({
      color: 0xFFD700,
      metalness: 1.0,
      roughness: 0.1,
      emissive: 0xB8860B,
      emissiveIntensity: 0.2,
    });
  }, []);

  return (
    <Float
      speed={2}
      rotationIntensity={0.3}
      floatIntensity={0.5}
    >
      <group ref={meshRef} scale={1.2}>
        {/* Main outer diamond shape */}
        <group ref={innerMeshRef}>
          {/* Outer diamond - main shape */}
          <mesh position={[0, 0, 0]} material={goldMaterial} rotation={[0, 0, Math.PI]}>
            <coneGeometry args={[1.5, 0.3, 6]} />
          </mesh>
          
          {/* Inner diamond layer */}
          <mesh position={[0, 0.1, 0]} material={edgeMaterial} rotation={[0, 0, Math.PI]}>
            <coneGeometry args={[1.1, 0.25, 6]} />
          </mesh>

          {/* Central rose bud - stylized geometric */}
          <mesh position={[0, 0.2, 0]} material={goldMaterial} rotation={[0, 0, Math.PI]}>
            <coneGeometry args={[0.6, 0.4, 5]} />
          </mesh>

          {/* Petal shapes - angular geometric */}
          {[0, 60, 120, 180, 240, 300].map((angle, i) => (
            <group key={i} rotation={[0, (angle * Math.PI) / 180, 0]}>
              <mesh 
                position={[0.4, 0.15, 0]} 
                material={edgeMaterial}
                rotation={[0, 0, -0.3]}
              >
                <boxGeometry args={[0.8, 0.1, 0.15]} />
              </mesh>
            </group>
          ))}

          {/* Vertical stem/line element */}
          <mesh position={[0, -0.5, 0]} material={goldMaterial}>
            <boxGeometry args={[0.08, 1.2, 0.08]} />
          </mesh>

          {/* Geometric accents */}
          <mesh position={[0, 0.35, 0]} material={edgeMaterial}>
            <octahedronGeometry args={[0.25]} />
          </mesh>
        </group>

        {/* Horizontal line bar (from the logo) */}
        <mesh position={[0, -0.8, 0]} material={goldMaterial}>
          <boxGeometry args={[2.5, 0.06, 0.06]} />
        </mesh>

        {/* Side accent lines */}
        <mesh position={[-1.4, -0.8, 0]} material={edgeMaterial}>
          <boxGeometry args={[0.3, 0.04, 0.04]} />
        </mesh>
        <mesh position={[1.4, -0.8, 0]} material={edgeMaterial}>
          <boxGeometry args={[0.3, 0.04, 0.04]} />
        </mesh>
      </group>
    </Float>
  );
}

// Scene with lighting
function Scene() {
  return (
    <>
      {/* Ambient light for base illumination */}
      <ambientLight intensity={0.3} />
      
      {/* Main spotlight - creates the dramatic effect */}
      <spotLight
        position={[0, 10, 5]}
        angle={0.5}
        penumbra={0.5}
        intensity={2}
        color="#FFD700"
        castShadow
      />
      
      {/* Rim light for edge definition */}
      <pointLight position={[-5, 5, 5]} intensity={1} color="#FFA500" />
      <pointLight position={[5, -5, 5]} intensity={0.8} color="#FFEC8B" />
      
      {/* Fill light */}
      <pointLight position={[0, 0, 8]} intensity={0.5} color="#FFF8DC" />

      <LogoGeometry />
      
      {/* Subtle shadow */}
      <ContactShadows
        position={[0, -2, 0]}
        opacity={0.3}
        scale={10}
        blur={2}
        far={4}
      />
      
      <Environment preset="studio" />
    </>
  );
}

// Main component
interface Logo3DProps {
  className?: string;
}

export default function Logo3D({ className = "" }: Logo3DProps) {
  return (
    <div className={`w-full h-full ${className}`}>
      <Canvas
        camera={{ position: [0, 0, 6], fov: 45 }}
        gl={{ 
          antialias: true, 
          alpha: true,
          powerPreference: "high-performance"
        }}
        dpr={[1, 2]}
      >
        <Scene />
      </Canvas>
    </div>
  );
}
