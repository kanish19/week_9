import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { PointerLockControls, KeyboardControls, Stars } from '@react-three/drei';
import { EffectComposer, Bloom, Vignette, Noise } from '@react-three/postprocessing';
import Hallway from './Hallway';
import Player from './Player';
import { useApp } from './Context';

const Experience = () => {
    const { currentView } = useApp();

    const keyboardMap = [
        { name: "forward", keys: ["ArrowUp", "KeyW"] },
        { name: "backward", keys: ["ArrowDown", "KeyS"] },
        { name: "left", keys: ["ArrowLeft", "KeyA"] },
        { name: "right", keys: ["ArrowRight", "KeyD"] },
        { name: "run", keys: ["Shift"] },
        { name: "interact", keys: ["KeyE"] },
        { name: "perspective", keys: ["KeyV"] },
    ];

    if (currentView !== 'hallway' && currentView !== 'admin') return null;

    return (
        <div className="canvas-container" style={{ background: '#050510' }}>
            <KeyboardControls map={keyboardMap}>
                <Canvas 
                  shadows 
                  dpr={[1, 1.5]} /* 🚀 Performance optimization: limit resolution on high-DPI screens */
                  gl={{ 
                    antialias: false, 
                    alpha: true, 
                    powerPreference: "high-performance",
                    failIfMajorPerformanceCaveat: false,
                    preserveDrawingBuffer: true
                  }}
                  onCreated={({ gl }) => {
                    gl.setClearColor('#050510', 1);
                  }}
                >
                    <Suspense fallback={null}>
                        {/* 🌟 Optimized Post-Processing */}
                        <EffectComposer disableNormalPass multisampling={0}>
                            <Bloom 
                              luminanceThreshold={0.5} /* Increased threshold to reduce load */
                              mipmapBlur 
                              intensity={1.0} 
                            />
                            <Vignette offset={0.3} darkness={0.8} />
                            <Noise opacity={0.015} />
                        </EffectComposer>

                        {/* Lighting */}
                        <ambientLight intensity={0.4} />
                        <pointLight position={[0, 5, 0]} intensity={30} color="#ffffff" castShadow distance={20} />
                        
                        <Stars radius={100} depth={50} count={3000} factor={3} fade speed={0.5} />
                        
                        <Hallway />
                        <Player />
                        
                    </Suspense>
                    <PointerLockControls />
                </Canvas>
            </KeyboardControls>
        </div>
    );
};

export default Experience;
