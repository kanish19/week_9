import React, { useState } from 'react';
import { useApp } from '../world/Context';
import { User, Settings, Play, Globe, MousePointer2, Search, Eye, Maximize2 } from 'lucide-react';

const HUD = () => {
    const { 
        isNearDoor, 
        currentView, 
        toggleAdmin, 
        nearbyDoorId, 
        cameraMode, 
        searchTerm, 
        setSearchTerm 
    } = useApp();
    const [hasStarted, setHasStarted] = useState(false);

    // Prompt logic
    const promptText = nearbyDoorId > 6 ? "ACCESS TERMINAL" : "INITIATE CONNECTION";
    const viewLabel = cameraMode === 'fpp' ? "FIRST PERSON POV" : "ARCHITECTURAL GOD VIEW";

    if (currentView !== 'hallway' && currentView !== 'admin') return null;

    return (
        <>
            {/* 🎯 Updated Start Overlay */}
            {!hasStarted && currentView === 'hallway' && (
                <div onClick={() => setHasStarted(true)} style={{
                    position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
                    background: 'rgba(5, 5, 10, 0.95)', zIndex: 1000,
                    display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                    cursor: 'pointer', pointerEvents: 'all'
                }}>
                    <div style={{
                        width: '80px', height: '80px', borderRadius: '50%', border: '2px solid var(--accent-cyan)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '2rem',
                        animation: 'pulse 1.5s infinite', background: 'rgba(0, 255, 255, 0.05)'
                    }}>
                        <MousePointer2 size={32} color="var(--accent-cyan)" />
                    </div>
                    <h1 style={{ letterSpacing: '12px', fontSize: '1.5rem', color: 'white', textTransform: 'uppercase', marginBottom: '1rem' }}>
                        Neural Link Init
                    </h1>
                    <p style={{ color: 'var(--accent-purple)', fontSize: '0.8rem', fontWeight: 800, letterSpacing: '2px' }}>
                         CLICK TO SYNC POV & CONTROLS
                    </p>
                    <div style={{ marginTop: '3rem', display: 'flex', gap: '2rem', color: 'var(--text-dim)', fontSize: '0.7rem' }}>
                         <span>[WASD] MOVE</span>
                         <span>[V] VIEW TOGGLE</span>
                         <span>[E / CLICK] ENTER</span>
                    </div>
                </div>
            )}

            <div className="crosshair"></div>
            
            <div className="hud-overlay" style={{ opacity: hasStarted ? 1 : 0, transition: 'opacity 1s' }}>
                <div className="hud-top">
                    {/* Left: Branding */}
                    <div className="logo-section">
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                            <div style={{ padding: '0.4rem', background: 'var(--accent-purple)', borderRadius: '8px' }}>
                                <Globe size={20} color="white" />
                            </div>
                            <div>
                                <h1 style={{ fontSize: '1.4rem', fontWeight: 800, background: 'linear-gradient(to right, #bc13fe, #00ffff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                                    AETHER CAMPUS
                                </h1>
                                <p style={{ fontSize: '0.7rem', color: 'var(--text-dim)', letterSpacing: '2px' }}>NEURAL LMS v3.0 PRESTIGE</p>
                            </div>
                        </div>
                    </div>

                    {/* Center: 🔍 Neural Search Bar */}
                    <div className="glass" style={{ 
                        position: 'absolute', left: '50%', transform: 'translateX(-50%)', 
                        width: '400px', padding: '0.5rem 1rem', display: 'flex', alignItems: 'center', gap: '1rem',
                        borderColor: searchTerm ? 'var(--accent-cyan)' : 'var(--glass-border)',
                        pointerEvents: 'all'
                    }}>
                        <Search size={18} color={searchTerm ? 'var(--accent-cyan)' : 'var(--text-dim)'} />
                        <input 
                            type="text" 
                            placeholder="SEARCH COURSE DIRECTORY..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            style={{ 
                                background: 'none', border: 'none', color: 'white', outline: 'none', 
                                width: '100%', fontSize: '0.8rem', letterSpacing: '1px',
                                fontFamily: 'inherit'
                            }}
                        />
                    </div>
                    
                    {/* Right: Actions */}
                    <div style={{ display: 'flex', gap: '1rem', pointerEvents: 'all' }}>
                        <div className="glass" style={{ padding: '0.5rem 1rem', display: 'flex', alignItems: 'center', gap: '0.8rem', border: 'none', background: 'rgba(255,255,255,0.05)' }}>
                             <Eye size={16} color="var(--accent-blue)" />
                             <span style={{ fontSize: '0.7rem', fontWeight: 800, color: 'var(--accent-blue)', letterSpacing: '1px' }}>{viewLabel}</span>
                        </div>
                        <button className="back-button glass" onClick={toggleAdmin}>
                            <Settings size={18} />
                        </button>
                        <button className="back-button glass">
                            <User size={18} />
                        </button>
                    </div>
                </div>

                <div className="hud-bottom">
                    {isNearDoor && (
                        <div className="interaction-prompt glass" style={{ borderColor: 'var(--accent-cyan)', color: 'var(--accent-cyan)' }}>
                            <div style={{ background: 'var(--accent-cyan)', padding: '0.2rem 0.5rem', borderRadius: '4px', color: 'black', fontWeight: 800, marginRight: '0.8rem' }}>E</div>
                            {promptText}
                            <span style={{ fontSize: '0.7rem', opacity: 0.6, marginLeft: '1rem' }}>(OR CLICK)</span>
                        </div>
                    )}
                </div>

                {/* Perspective Hint (Bottom Right) */}
                <div style={{ position: 'fixed', bottom: '2rem', right: '2rem', textAlign: 'right', pointerEvents: 'all' }}>
                    <div style={{ fontSize: '0.6rem', color: 'var(--text-dim)', marginBottom: '0.5rem' }}>POV CONTROL PANEL</div>
                    <button className="back-button glass" style={{ fontSize: '0.7rem', borderColor: 'var(--accent-purple)' }}>
                         PRESS [V] TO MANAGE PERSPECTIVE
                    </button>
                </div>

                {/* Stats (Bottom Left) */}
                <div style={{ position: 'fixed', bottom: '2rem', left: '2rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <div style={{ fontSize: '0.6rem', color: 'var(--accent-cyan)', letterSpacing: '1px' }}>LINK: UPLINK_ESTABLISHED</div>
                    <div style={{ fontSize: '0.6rem', color: 'var(--accent-purple)', letterSpacing: '1px' }}>NEURAL_MAP: {cameraMode === 'god' ? 'ACTIVE' : 'IDLE'}</div>
                    <div style={{ width: '100px', height: '1px', background: 'rgba(255,255,255,0.1)' }}></div>
                </div>
            </div>

            <div className="vignette"></div>
        </>
    );
};

export default HUD;
