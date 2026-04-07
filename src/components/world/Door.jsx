import React, { useRef, useState } from 'react';
import { Text, Box, Float } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useApp } from './Context';

const Door = ({ course }) => {
  const { id, name, position, rotation, color } = course;
  const [hovered, setHovered] = useState(false);
  
  const doorRef = useRef();
  const { activeCourse, enterClassroom, nearbyDoorId, currentView, searchTerm } = useApp();

  // Search Highlight Logic
  const isSearchMatch = searchTerm && name.toLowerCase().includes(searchTerm.toLowerCase());
  const isActive = activeCourse?.id === id;
  const isTargeted = nearbyDoorId === id;

  useFrame((state) => {
    if (doorRef.current) {
        // Open/Close
        const targetRotation = isActive ? Math.PI / 1.5 : 0;
        doorRef.current.rotation.y = THREE.MathUtils.lerp(doorRef.current.rotation.y, targetRotation, 0.08);
        
        // Scale and Glow (Search match gets a unique pulse)
        let targetScale = (hovered || isTargeted) ? 1.05 : 1;
        if (isSearchMatch) targetScale = 1.1 + Math.sin(state.clock.elapsedTime * 5) * 0.05;

        doorRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
        
        let glowIntensity = (hovered || isTargeted) ? 15 : 1;
        if (isSearchMatch) glowIntensity = 20 + Math.sin(state.clock.elapsedTime * 10) * 10;

        doorRef.current.material.emissiveIntensity = THREE.MathUtils.lerp(
            doorRef.current.material.emissiveIntensity,
            glowIntensity,
            0.1
        );
    }
  });

  const handleClick = () => {
      if (currentView === 'hallway') {
          enterClassroom(course);
      }
  };

  return (
    <group position={position} rotation={rotation}
           onPointerOver={() => setHovered(true)}
           onPointerOut={() => setHovered(false)}
           onClick={handleClick}
           style={{ cursor: 'pointer' }}>
      
      {/* 🚪 Door Leaf */}
      <mesh ref={doorRef} position={[1.5, 0, 0]}>
        <boxGeometry args={[3, 5, 0.1]} />
        <meshStandardMaterial 
          color={isSearchMatch ? "white" : "#0b0b15"} 
          emissive={isSearchMatch ? "white" : color} 
          emissiveIntensity={1}
          metalness={0.9}
          roughness={0.1}
        />
      </mesh>

      {/* Frame */}
      <group position={[1.5, 0, -0.05]}>
          <Box args={[3.2, 5.2, 0.1]} position={[0, 0, -0.1]}>
            <meshStandardMaterial color={color} emissive={color} emissiveIntensity={2} transparent opacity={0.3} />
          </Box>
          <Box args={[0.05, 5.2, 0.15]} position={[-1.6, 0, 0]}>
             <meshStandardMaterial color={color} emissive={color} emissiveIntensity={8} />
          </Box>
          <Box args={[0.05, 5.2, 0.15]} position={[1.6, 0, 0]}>
             <meshStandardMaterial color={color} emissive={color} emissiveIntensity={8} />
          </Box>
      </group>

      {/* Label */}
      <Float speed={2} rotationIntensity={0.1} floatIntensity={0.3} position={[1.5, 3.2, 0.5]}>
        <Text
          fontSize={0.35}
          color={isSearchMatch ? "gold" : "white"}
          anchorX="center"
          anchorY="middle"
          font="/font.woff"
          maxWidth={2.5}
          textAlign="center"
        >
          {name}
        </Text>
      </Float>

    </group>
  );
};

export default Door;
