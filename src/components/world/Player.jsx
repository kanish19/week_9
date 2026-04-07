import React, { useRef, useEffect, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { useKeyboardControls } from '@react-three/drei';
import * as THREE from 'three';
import { useApp } from './Context';
import gsap from 'gsap';

const Player = () => {
    const [, getKeys] = useKeyboardControls();
    const { camera } = useThree();
    const { 
        setIsNearDoor, 
        setNearbyDoorId, 
        nearbyDoorId, 
        isNearDoor, 
        enterClassroom, 
        currentView, 
        toggleAdmin,
        cameraMode,
        togglePerspective 
    } = useApp();
    
    // Boundaries
    const bounds = { x_min: -4.2, x_max: 4.2, z_min: -95, z_max: 5 };
    const velocity = useRef(new THREE.Vector3());
    const direction = useRef(new THREE.Vector3());
    const speed = 0.08; 
    const damping = 0.85;
    
    const time = useRef(0);
    const bobbingAmount = 0.04;
    const isEntering = useRef(false);
    const [lastV, setLastV] = useState(false);

    const interactables = [
        { id: 1, type: 'course', name: "Advanced 3D Design", position: [-4.9, 0, -10] },
        { id: 2, type: 'course', name: "AI & Machine Learning", position: [4.9, 0, -10] },
        { id: 3, type: 'course', name: "Next-Gen Frontend", position: [-4.9, 0, -25] },
        { id: 4, type: 'course', name: "Cybersecurity 101", position: [4.9, 0, -25] },
        { id: 5, type: 'course', name: "Game Engine Mechanics", position: [-4.9, 0, -40] },
        { id: 6, type: 'course', name: "Cloud Architecture", position: [4.9, 0, -40] },
        { id: 7, type: 'admin', name: "Admin Terminal", position: [-3, 0, -90] },
        { id: 8, type: 'profile', name: "Student Identity", position: [3, 0, -90] },
    ];

    // Handle Perspective Changes
    useEffect(() => {
        if (currentView !== 'hallway') return;

        if (cameraMode === 'god') {
            gsap.to(camera.position, { x: 0, y: 35, z: -40, duration: 2, ease: "power3.inOut" });
            gsap.to(camera.rotation, { x: -Math.PI / 2.5, y: 0, z: 0, duration: 2, ease: "power3.inOut" });
        } else {
            gsap.to(camera.position, { x: 0, y: 1.6, z: 5, duration: 2, ease: "power3.inOut" });
            gsap.to(camera.rotation, { x: 0, y: 0, z: 0, duration: 2, ease: "power3.inOut" });
        }
    }, [cameraMode, currentView]);

    // Handle Sitting View
    useEffect(() => {
        if (currentView === 'classroom') {
            gsap.to(camera.position, { y: 1.2, duration: 1 }); // Lower POV for sitting
        }
    }, [currentView]);

    useFrame((state, delta) => {
        const { forward, backward, left, right, run, interact, perspective } = getKeys();

        // Toggle Perspective (Debounced)
        if (perspective && !lastV) {
            togglePerspective();
        }
        setLastV(perspective);

        if (currentView !== 'hallway' || isEntering.current || cameraMode === 'god') return;

        // Proximity Logic
        let closestDist = 100;
        let closestId = null;

        interactables.forEach(item => {
            const dist = camera.position.distanceTo(new THREE.Vector3(...item.position));
            if (dist < 5 && dist < closestDist) {
                closestDist = dist;
                closestId = item.id;
            }
        });

        if (closestId) {
            setIsNearDoor(true);
            setNearbyDoorId(closestId);
        } else {
            setIsNearDoor(false);
            setNearbyDoorId(null);
        }

        // Interaction
        if (interact && isNearDoor) {
            const item = interactables.find(i => i.id === nearbyDoorId);
            if (!item) return;

            isEntering.current = true;
            const tl = gsap.timeline();

            if (item.type === 'course') {
                tl.to(camera.position, { x: item.position[0] * 0.7, z: item.position[2], duration: 1, ease: "power2.inOut" });
                tl.to(camera.rotation, { y: item.position[0] < 0 ? -Math.PI / 2 : Math.PI / 2, duration: 0.5 }, "-=0.5");
                tl.to(camera.position, { x: item.position[0] * 1.5, duration: 1.5, ease: "power1.in", onComplete: () => {
                    enterClassroom(item);
                    isEntering.current = false;
                }});
            } else if (item.type === 'admin') {
                tl.to(camera.position, { x: item.position[0], z: item.position[2] + 2, duration: 1, onComplete: () => {
                    toggleAdmin();
                    isEntering.current = false;
                }});
            }
        }

        // Movement
        direction.current.z = Number(forward) - Number(backward);
        direction.current.x = Number(right) - Number(left);
        direction.current.normalize();
        
        const moveSpeed = (run ? speed * 1.5 : speed) * delta * 60;
        
        if (forward || backward) velocity.current.z -= direction.current.z * moveSpeed;
        if (right || left) velocity.current.x -= direction.current.x * moveSpeed;
        
        velocity.current.multiplyScalar(damping);
        
        camera.position.z += velocity.current.z;
        camera.position.x += velocity.current.x;
        
        camera.position.y = 1.6;
        camera.position.x = Math.max(bounds.x_min, Math.min(bounds.x_max, camera.position.x));
        camera.position.z = Math.max(bounds.z_min, Math.min(bounds.z_max, camera.position.z));
        
        // Bobbing
        if (velocity.current.length() > 0.01) {
            time.current += delta * (run ? 10 : 7);
            camera.position.y += Math.sin(time.current) * bobbingAmount;
            camera.rotation.z = THREE.MathUtils.lerp(camera.rotation.z, -direction.current.x * 0.01, 0.1);
        } else {
            camera.position.y += Math.sin(state.clock.elapsedTime * 1.2) * 0.015;
            camera.rotation.z = THREE.MathUtils.lerp(camera.rotation.z, 0, 0.1);
        }
    });

    return null;
};

export default Player;
