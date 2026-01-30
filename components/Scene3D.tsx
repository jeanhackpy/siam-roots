import React, { useRef, useMemo, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { MeshDistortMaterial, Sphere, Float, Environment, Stars, Sparkles, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { Herb } from '../types';

// Fix TypeScript errors for R3F elements by extending JSX.IntrinsicElements
declare global {
  namespace JSX {
    interface IntrinsicElements {
      ambientLight: any;
      pointLight: any;
      spotLight: any;
      group: any;
    }
  }
}

interface Scene3DProps {
  activeHerb: Herb;
}

// Configuration for the procedural generation of root shapes (Rhizomes)
// 12 Nodes (spheres) per plant to create a complex organic shape
const NODE_COUNT = 12;

const getHerbConfiguration = (type: string, index: number) => {
  const t = index / NODE_COUNT;
  // Turmeric: Elongated, finger-like (Linear spread on X axis)
  if (type === 'turmeric') {
     return {
       position: [
         (index - NODE_COUNT / 2) * 0.35 + Math.sin(index) * 0.2, // Elongated X
         Math.cos(index * 2) * 0.2, // Slight Y variation
         Math.sin(index * 2) * 0.2  // Slight Z variation
       ] as [number, number, number],
       scale: 0.8 + Math.random() * 0.4
     };
  } 
  // Phlai: Bulbous, round cluster (Spherical distribution)
  else if (type === 'phlai') {
    const phi = Math.acos(-1 + (2 * index) / NODE_COUNT);
    const theta = Math.sqrt(NODE_COUNT * Math.PI) * phi;
    return {
      position: [
        0.8 * Math.cos(theta) * Math.sin(phi),
        0.8 * Math.sin(theta) * Math.sin(phi),
        0.8 * Math.cos(phi)
      ] as [number, number, number],
      scale: 1.2 + Math.random() * 0.5 // Larger chunks
    };
  } 
  // Galangal: Knobby, twisted, dense (Randomized noise)
  else {
    return {
      position: [
        Math.sin(index * 132.1) * 0.8,
        Math.cos(index * 52.3) * 0.6,
        Math.sin(index * 12.5) * 0.6
      ] as [number, number, number],
      scale: 0.6 + Math.random() * 0.4 // Smaller, tighter knots
    };
  }
};

const RhizomeNode = ({ 
  position, 
  scale, 
  color, 
  targetPosition, 
  targetScale 
}: { 
  position: [number, number, number], 
  scale: number, 
  color: THREE.Color,
  targetPosition: [number, number, number],
  targetScale: number
}) => {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state, delta) => {
    if (meshRef.current) {
      // Smoothly interpolate position and scale to morph between plants
      meshRef.current.position.lerp(new THREE.Vector3(...targetPosition), delta * 2);
      const currentScale = meshRef.current.scale.x;
      const nextScale = THREE.MathUtils.lerp(currentScale, targetScale, delta * 2);
      meshRef.current.scale.set(nextScale, nextScale, nextScale);
    }
  });

  return (
    <Sphere args={[1, 32, 32]} position={position} scale={scale} ref={meshRef}>
       <MeshDistortMaterial
          color={color}
          distort={0.6} // High distortion for "root skin" texture
          speed={1.5}
          roughness={0.6}
          metalness={0.4}
        />
    </Sphere>
  );
}

const ProceduralRhizome = ({ activeHerb }: { activeHerb: Herb }) => {
  const groupRef = useRef<THREE.Group>(null);
  
  // Create state for nodes to track their morphing targets
  // We use useMemo to generate the configurations based on the herb type
  const targetConfig = useMemo(() => {
    return Array.from({ length: NODE_COUNT }).map((_, i) => getHerbConfiguration(activeHerb.modelType, i));
  }, [activeHerb.modelType]);

  // Color transition logic
  const colorRef = useRef(new THREE.Color(activeHerb.color));
  const targetColor = useMemo(() => new THREE.Color(activeHerb.color), [activeHerb.color]);
  
  // Scroll rotation logic
  const rotationY = useRef(0);

  useEffect(() => {
    const handleScroll = (e: WheelEvent) => {
      // Rotate based on scroll delta
      rotationY.current += e.deltaY * 0.002;
    };
    window.addEventListener('wheel', handleScroll);
    return () => window.removeEventListener('wheel', handleScroll);
  }, []);

  useFrame((state, delta) => {
    // Color Lerp
    colorRef.current.lerp(targetColor, delta * 1.5);
    
    // Group Rotation (Auto + Scroll)
    if (groupRef.current) {
      // Gentle auto rotation
      groupRef.current.rotation.y += delta * 0.1; 
      // Add scroll based rotation impulse (smoothing handled by direct add)
      groupRef.current.rotation.y += (rotationY.current - groupRef.current.rotation.y) * 0.1;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
      <group ref={groupRef}>
        {targetConfig.map((config, i) => (
          <RhizomeNode 
            key={i}
            position={[0,0,0]} // Start at center
            scale={0}
            targetPosition={config.position}
            targetScale={config.scale}
            color={colorRef.current}
          />
        ))}
      </group>
    </Float>
  );
};

const AnimatedLight = ({ color }: { color: string }) => {
  const lightRef = useRef<THREE.PointLight>(null);
  const targetColor = useMemo(() => new THREE.Color(color), [color]);

  useFrame((_, delta) => {
    if (lightRef.current) {
      lightRef.current.color.lerp(targetColor, delta * 2);
    }
  });

  return <pointLight ref={lightRef} position={[-10, -10, -10]} intensity={1} />;
};

export const Scene3D: React.FC<Scene3DProps> = ({ activeHerb }) => {
  return (
    // Changed to pointer-events-auto to allow interaction
    <div className="absolute inset-0 z-0 pointer-events-auto cursor-grab active:cursor-grabbing">
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
        <OrbitControls 
          enablePan={false} 
          enableZoom={true} 
          minDistance={3} 
          maxDistance={8} 
          autoRotate={false}
          dampingFactor={0.05}
        />
        
        <ambientLight intensity={0.4} />
        <spotLight position={[10, 10, 10]} angle={0.25} penumbra={1} intensity={1.5} />
        
        {/* Backlight/Fill Light */}
        <AnimatedLight color={activeHerb.secondaryColor} />
        
        <Environment preset="city" />
        <Stars radius={100} depth={50} count={2000} factor={4} saturation={0} fade speed={1} />
        
        {/* Procedural Rhizome Model */}
        <ProceduralRhizome activeHerb={activeHerb} />
        
        <Sparkles 
          count={80} 
          scale={10} 
          size={4} 
          speed={0.4} 
          opacity={0.4} 
          color={activeHerb.secondaryColor}
        />
      </Canvas>
      <div className="absolute inset-0 bg-gradient-to-t from-[#0f1115] via-transparent to-transparent opacity-80 pointer-events-none" />
    </div>
  );
};