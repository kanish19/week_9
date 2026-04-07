import React, { useMemo } from 'react';
import Door from './Door';
import { Box, Plane, MeshReflectorMaterial, Float, Text } from '@react-three/drei';
import * as THREE from 'three';

const Hallway = () => {
  const hallwayLength = 100;
  const hallwayWidth = 10;
  const hallwayHeight = 6;

  // Course doors configuration
  const courses = [
    { id: 1, name: "Advanced 3D Design", position: [-4.9, 0, -10], rotation: [0, Math.PI / 2, 0], color: "#bc13fe" },
    { id: 2, name: "AI & Machine Learning", position: [4.9, 0, -10], rotation: [0, -Math.PI / 2, 0], color: "#00ffff" },
    { id: 3, name: "Next-Gen Frontend", position: [-4.9, 0, -25], rotation: [0, Math.PI / 2, 0], color: "#1e90ff" },
    { id: 4, name: "Cybersecurity 101", position: [4.9, 0, -25], rotation: [0, -Math.PI / 2, 0], color: "#ff0080" },
    { id: 5, name: "Game Engine Mechanics", position: [-4.9, 0, -40], rotation: [0, Math.PI / 2, 0], color: "#39ff14" },
    { id: 6, name: "Cloud Architecture", position: [4.9, 0, -40], rotation: [0, -Math.PI / 2, 0], color: "#ffda1f" },
  ];

  const pillars = useMemo(() => {
    const p = [];
    for (let z = 0; z > -hallwayLength + 10; z -= 15) {
      if (z !== 0) {
        p.push({ x: -4.8, z: z });
        p.push({ x: 4.8, z: z });
      }
    }
    return p;
  }, [hallwayLength]);

  return (
    <group>
      {/* 🚀 Reflective Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2, -hallwayLength / 2 + 5]} receiveShadow>
        <planeGeometry args={[hallwayWidth, hallwayLength]} />
        <MeshReflectorMaterial
          blur={[300, 100]}
          resolution={512} /* ⚡ Optimized for better FPS */
          mixBlur={1}
          mixStrength={40}
          roughness={1}
          depthScale={1.2}
          minDepthThreshold={0.4}
          maxDepthThreshold={1.4}
          color="#05050a"
          metalness={0.5}
          mirror={1}
        />
      </mesh>

      {/* Ceiling Panels */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 4, -hallwayLength / 2 + 5]}>
        <planeGeometry args={[hallwayWidth, hallwayLength]} />
        <meshStandardMaterial color="#0b0b15" emissive="#bc13fe" emissiveIntensity={0.01} />
      </mesh>

      {/* Wall Paneling */}
      <mesh position={[-hallwayWidth / 2, 1, -hallwayLength / 2 + 5]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[hallwayLength, hallwayHeight]} />
        <meshStandardMaterial color="#08081a" metalness={0.8} roughness={0.2} />
      </mesh>
      <mesh position={[hallwayWidth / 2, 1, -hallwayLength / 2 + 5]} rotation={[0, -Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[hallwayLength, hallwayHeight]} />
        <meshStandardMaterial color="#08081a" metalness={0.8} roughness={0.2} />
      </mesh>

      {/* Pillars */}
      {pillars.map((p, i) => (
        <group key={i} position={[p.x, 1, p.z]}>
          <Box args={[0.4, 6, 0.4]}>
            <meshStandardMaterial color="#101025" metalness={0.9} roughness={0.1} />
          </Box>
        </group>
      ))}

      {/* 🖥 Neural Control Center (End of Hallway) */}
      <group position={[0, 1, -95]}>
          <Box args={[10.1, 6.1, 0.1]} position={[0, 0, -0.1]}>
              <meshStandardMaterial color="#0b0b15" />
          </Box>
          
          {/* Admin Terminal (Left) */}
          <group position={[-3, 0, 0.1]}>
              <Box args={[2.5, 3.5, 0.2]}>
                  <meshStandardMaterial color="#050510" emissive="#bc13fe" emissiveIntensity={0.5} />
              </Box>
              <Text position={[0, 2, 0.2]} fontSize={0.2} font="/font.woff">ADMIN TERMINAL</Text>
              <pointLight position={[0, 0, 2]} intensity={10} color="#bc13fe" distance={5} />
          </group>

          {/* Identity Node (Right) */}
          <group position={[3, 0, 0.1]}>
              <Box args={[2.5, 3.5, 0.2]}>
                  <meshStandardMaterial color="#050510" emissive="#00ffff" emissiveIntensity={0.5} />
              </Box>
              <Text position={[0, 2, 0.2]} fontSize={0.2} font="/font.woff">IDENTITY NODE</Text>
              <pointLight position={[0, 0, 2]} intensity={10} color="#00ffff" distance={5} />
          </group>

          <Text position={[0, 4, 0.1]} fontSize={0.5} font="/font.woff" color="white">NEURAL CONTROL CENTER</Text>
      </group>

      {/* Doors */}
      {courses.map(course => (
        <group key={course.id}>
          <Door course={course} />
          <pointLight 
            position={[course.position[0] * 0.9, 1.5, course.position[2]]} 
            intensity={25} 
            color={course.color} 
            distance={8}
            decay={2}
          />
        </group>
      ))}

      <Particles count={200} />
    </group>
  );
};

const Particles = ({ count }) => {
  const points = useMemo(() => {
    const p = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
        p[i * 3] = (Math.random() - 0.5) * 12;
        p[i * 3 + 1] = Math.random() * 8 - 2;
        p[i * 3 + 2] = -Math.random() * 100;
    }
    return p;
  }, [count]);

  return (
    <points>
        <bufferGeometry>
            <bufferAttribute 
                attach="attributes-position" 
                count={count} 
                array={points} 
                itemSize={3} 
            />
        </bufferGeometry>
        <pointsMaterial size={0.02} color="#00ffff" transparent opacity={0.4} sizeAttenuation />
    </points>
  );
};

export default Hallway;
