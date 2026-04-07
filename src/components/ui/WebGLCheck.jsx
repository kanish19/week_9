import React, { useState, useEffect } from 'react';

const WebGLCheck = ({ children }) => {
  const [isSupported, setIsSupported] = useState(true);
  const [errorReason, setErrorReason] = useState("");

  useEffect(() => {
    const checkWebGL = () => {
      try {
        const canvas = document.createElement('canvas');
        const gl = canvas.getContext('webgl2') || canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
        if (!gl) {
          setIsSupported(false);
          setErrorReason("Your browser or device does not support WebGL.");
          return;
        }
        
        // Optional: check for hardware acceleration/major caveat
        const debugInfo = gl.getExtension('WEBGL_debug_renderer_info');
        if (debugInfo) {
          const renderer = gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL);
          if (renderer && renderer.includes("SwiftShader") || renderer && renderer.includes("Software")) {
            // Software rendering might be too slow, but we'll try anyway
            console.warn("Software rendering detected. Performance may be poor.");
          }
        }
      } catch (e) {
        setIsSupported(false);
        setErrorReason(e.message);
      }
    };

    checkWebGL();
  }, []);

  if (!isSupported) {
    return (
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        background: '#0b0b15',
        color: '#e0e0f0',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem',
        textAlign: 'center',
        zIndex: 9999
      }}>
        <h1 style={{ color: '#bc13fe', marginBottom: '1rem' }}>3D Scene Unavailable</h1>
        <p style={{ maxWidth: '600px', lineHeight: '1.6', marginBottom: '2rem' }}>
          We could not initialize the WebGL context. This usually happens if hardware acceleration is disabled in your browser settings or if your graphics drivers are outdated.
        </p>
        <div className="glass" style={{ padding: '1rem', border: '1px solid #bc13fe', borderRadius: '8px', background: 'rgba(188, 19, 254, 0.05)' }}>
          <code style={{ fontSize: '0.8rem', color: '#00ffff' }}>Error: {errorReason}</code>
        </div>
        <button 
          onClick={() => window.location.reload()}
          className="back-button" 
          style={{ marginTop: '2rem', pointerEvents: 'all' }}
        >
          Try Reloading
        </button>
      </div>
    );
  }

  return children;
};

export default WebGLCheck;
