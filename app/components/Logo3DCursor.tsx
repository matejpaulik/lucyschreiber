"use client";

import { useRef, useEffect, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Float } from "@react-three/drei";
import * as THREE from "three";

// Logo that follows cursor
function CursorLogoGeometry() {
  const meshRef = useRef<THREE.Group>(null);
  const targetRotation = useRef({ x: 0, y: 0 });
  const { viewport } = useThree();

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Normalize mouse position to -1 to 1
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -(e.clientY / window.innerHeight) * 2 + 1;
      
      // Set target rotation based on mouse position
      targetRotation.current = {
        x: y * 0.5, // Tilt up/down
        y: x * 0.8, // Rotate left/right
      };
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useFrame((state, delta) => {
    if (meshRef.current) {
      // Smooth interpolation towards target rotation
      meshRef.current.rotation.x = THREE.MathUtils.lerp(
        meshRef.current.rotation.x,
        targetRotation.current.x,
        delta * 3
      );
      meshRef.current.rotation.y = THREE.MathUtils.lerp(
        meshRef.current.rotation.y,
        targetRotation.current.y + state.clock.elapsedTime * 0.1, // Add subtle auto rotation
        delta * 3
      );
      
      // Gentle floating
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
    }
  });

  // Rich gold material
  const goldMaterial = new THREE.MeshStandardMaterial({
    color: 0xD4AF37,
    metalness: 1.0,
    roughness: 0.12,
    emissive: 0x8B6914,
    emissiveIntensity: 0.15,
  });

  const brightGoldMaterial = new THREE.MeshStandardMaterial({
    color: 0xFFD700,
    metalness: 1.0,
    roughness: 0.08,
    emissive: 0xB8860B,
    emissiveIntensity: 0.25,
  });

  return (
    <Float
      speed={1.5}
      rotationIntensity={0.1}
      floatIntensity={0.3}
    >
      <group ref={meshRef} scale={1.5}>
        {/* Main diamond structure */}
        <mesh material={goldMaterial} rotation={[0, 0, Math.PI]}>
          <coneGeometry args={[1.4, 0.25, 6]} />
        </mesh>
        
        {/* Inner layer */}
        <mesh position={[0, 0.08, 0]} material={brightGoldMaterial} rotation={[0, 0, Math.PI]}>
          <coneGeometry args={[1.0, 0.2, 6]} />
        </mesh>

        {/* Central rose element */}
        <mesh position={[0, 0.18, 0]} material={goldMaterial} rotation={[0, 0, Math.PI]}>
          <coneGeometry args={[0.5, 0.35, 5]} />
        </mesh>

        {/* Geometric petals */}
        {[0, 60, 120, 180, 240, 300].map((angle, i) => (
          <group key={i} rotation={[0, (angle * Math.PI) / 180, 0]}>
            <mesh 
              position={[0.35, 0.12, 0]} 
              material={brightGoldMaterial}
              rotation={[0, 0, -0.25]}
            >
              <boxGeometry args={[0.7, 0.08, 0.12]} />
            </mesh>
          </group>
        ))}

        {/* Stem */}
        <mesh position={[0, -0.45, 0]} material={goldMaterial}>
          <boxGeometry args={[0.06, 1.0, 0.06]} />
        </mesh>

        {/* Top octahedron accent */}
        <mesh position={[0, 0.32, 0]} material={brightGoldMaterial}>
          <octahedronGeometry args={[0.2]} />
        </mesh>

        {/* Horizontal bar */}
        <mesh position={[0, -0.75, 0]} material={goldMaterial}>
          <boxGeometry args={[2.2, 0.05, 0.05]} />
        </mesh>

        {/* Side accents */}
        <mesh position={[-1.25, -0.75, 0]} material={brightGoldMaterial}>
          <boxGeometry args={[0.25, 0.03, 0.03]} />
        </mesh>
        <mesh position={[1.25, -0.75, 0]} material={brightGoldMaterial}>
          <boxGeometry args={[0.25, 0.03, 0.03]} />
        </mesh>
      </group>
    </Float>
  );
}

function Scene() {
  return (
    <>
      {/* Dramatic lighting setup */}
      <ambientLight intensity={0.2} />
      
      {/* Main golden spotlight */}
      <spotLight
        position={[0, 8, 4]}
        angle={0.6}
        penumbra={0.4}
        intensity={3}
        color="#FFD700"
        castShadow
      />
      
      {/* Warm rim lights */}
      <pointLight position={[-4, 4, 4]} intensity={1.2} color="#FFA500" />
      <pointLight position={[4, -4, 4]} intensity={1} color="#FFEC8B" />
      <pointLight position={[0, 0, 6]} intensity={0.6} color="#FFF8DC" />
      
      {/* Subtle blue fill for contrast */}
      <pointLight position={[-3, -3, 2]} intensity={0.3} color="#4169E1" />

      <CursorLogoGeometry />
      <Environment preset="studio" />
    </>
  );
}

interface Logo3DCursorProps {
  className?: string;
}

export default function Logo3DCursor({ className = "" }: Logo3DCursorProps) {
  return (
    <div className={`w-full h-full ${className}`}>
      <Canvas
        camera={{ position: [0, 0, 5], fov: 40 }}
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
