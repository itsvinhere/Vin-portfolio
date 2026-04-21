"use client"

import { Float, MeshDistortMaterial } from "@react-three/drei"
import { useFrame } from "@react-three/fiber"
import { useRef } from "react"
import type * as THREE from "three"

function FloatingSphere({ position, color, speed, distort }: { 
  position: [number, number, number]
  color: string
  speed: number
  distort: number
}) {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.2
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.3
    }
  })

  return (
    <Float speed={speed} rotationIntensity={1} floatIntensity={2}>
      <mesh ref={meshRef} position={position}>
        <sphereGeometry args={[0.5, 64, 64]} />
        <MeshDistortMaterial
          color={color}
          roughness={0.1}
          metalness={0.8}
          distort={distort}
          speed={2}
        />
      </mesh>
    </Float>
  )
}

function FloatingTorus({ position, color, speed }: {
  position: [number, number, number]
  color: string
  speed: number
}) {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.3
      meshRef.current.rotation.z = state.clock.elapsedTime * 0.2
    }
  })

  return (
    <Float speed={speed} rotationIntensity={2} floatIntensity={1.5}>
      <mesh ref={meshRef} position={position}>
        <torusGeometry args={[0.4, 0.15, 16, 100]} />
        <meshStandardMaterial color={color} metalness={0.9} roughness={0.1} />
      </mesh>
    </Float>
  )
}

function FloatingOctahedron({ position, color, speed }: {
  position: [number, number, number]
  color: string
  speed: number
}) {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.4
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.2
    }
  })

  return (
    <Float speed={speed} rotationIntensity={1.5} floatIntensity={2}>
      <mesh ref={meshRef} position={position}>
        <octahedronGeometry args={[0.4]} />
        <meshStandardMaterial color={color} metalness={0.8} roughness={0.2} wireframe />
      </mesh>
    </Float>
  )
}

export function FloatingShapes() {
  return (
    <group>
      <FloatingSphere position={[-4, 2, -2]} color="#06b6d4" speed={1.5} distort={0.4} />
      <FloatingSphere position={[4, -2, -3]} color="#8b5cf6" speed={2} distort={0.3} />
      <FloatingSphere position={[3, 3, -4]} color="#10b981" speed={1} distort={0.5} />
      <FloatingTorus position={[-3, -2, -2]} color="#f59e0b" speed={1.8} />
      <FloatingTorus position={[5, 1, -3]} color="#ec4899" speed={1.2} />
      <FloatingOctahedron position={[-5, 0, -4]} color="#3b82f6" speed={1.3} />
      <FloatingOctahedron position={[0, -3, -3]} color="#14b8a6" speed={1.6} />
    </group>
  )
}
