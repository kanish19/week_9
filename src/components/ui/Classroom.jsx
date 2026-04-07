import React, { useEffect } from 'react';
import { useApp } from '../world/Context';
import { Play, FileText, ChevronLeft, Award, Settings, MessageSquare, Terminal, Eye, Volume2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Classroom = () => {
    const { activeCourse, currentView, exitClassroom } = useApp();

    if (currentView !== 'classroom') return null;

    return (
        <AnimatePresence>
            {currentView === 'classroom' && (
                <motion.div 
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className={`classroom-overlay visible`}
                    style={{ background: 'radial-gradient(circle at center, rgba(15,15,30,0.8), rgba(5,5,10,1))' }}
                >
                    {/* Top Bar (Animated Slide Down) */}
                    <motion.div 
                        initial={{ y: -20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}
                    >
                        <button className="back-button glass" onClick={exitClassroom}>
                            <ChevronLeft size={20} />
                            DISCONNECT
                        </button>
                        
                        <div style={{ textAlign: 'center' }}>
                            <div style={{ fontSize: '0.7rem', color: 'var(--accent-purple)', letterSpacing: '4px', marginBottom: '0.4rem' }}>MODULE_01_SYNCHRONIZING</div>
                            <h2 style={{ fontSize: '1.6rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '2px' }}>
                                {activeCourse?.name || "Neural Studio"}
                            </h2>
                        </div>

                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <div className="glass" style={{ padding: '0.6rem 1.2rem', display: 'flex', alignItems: 'center', gap: '0.8rem', borderColor: 'var(--accent-cyan)' }}>
                                <Award size={18} color="var(--accent-cyan)" />
                                <span style={{ fontSize: '0.8rem', fontWeight: 800 }}>Lvl. 42 / SENIOR</span>
                            </div>
                        </div>
                    </motion.div>

                    {/* Main Grid (Animated Fade In) */}
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: '2rem', height: 'calc(100% - 120px)' }}>
                        
                        {/* Left: Interactive Content Area */}
                        <motion.div 
                            initial={{ x: -30, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ delay: 0.4 }}
                            className="glass" 
                            style={{ position: 'relative', overflow: 'hidden', padding: '1.5rem', display: 'flex', flexDirection: 'column' }}
                        >
                            {/* Technical Corner Ornaments */}
                            <div style={{ position: 'absolute', top: 0, left: 0, width: '20px', height: '20px', borderTop: '2px solid var(--accent-cyan)', borderLeft: '2px solid var(--accent-cyan)' }}></div>
                            <div style={{ position: 'absolute', bottom: 0, right: 0, width: '20px', height: '20px', borderBottom: '2px solid var(--accent-cyan)', borderRight: '2px solid var(--accent-cyan)' }}></div>

                            <div style={{ width: '100%', aspectRatio: '16/9', background: '#000', borderRadius: '4px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.05)' }}>
                                <div style={{ position: 'relative', width: '100%', height: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                                    <div style={{ position: 'absolute', width: '150px', height: '150px', borderRadius: '50%', background: 'var(--accent-blue)', opacity: 0.1, filter: 'blur(40px)', animation: 'pulse 3s infinite' }}></div>
                                    <Play size={80} color="var(--accent-blue)" style={{ filter: 'drop-shadow(0 0 10px rgba(30, 144, 255, 0.5))' }} />
                                    
                                    {/* HUD Elements over Video */}
                                    <div style={{ position: 'absolute', bottom: '1rem', right: '1rem', background: 'rgba(0,0,0,0.5)', padding: '0.4rem 0.8rem', borderRadius: '4px', fontSize: '0.7rem', color: 'var(--accent-cyan)', border: '1px solid var(--accent-cyan)' }}>
                                        STREAMING_LIVE_LINK_01
                                    </div>
                                </div>
                            </div>
                            
                            <div style={{ marginTop: '2rem' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                                    <Terminal size={18} color="var(--accent-blue)" />
                                    <h3 style={{ textTransform: 'uppercase', letterSpacing: '2px' }}>Neural Interface Overview</h3>
                                </div>
                                <p style={{ color: 'var(--text-dim)', lineHeight: '1.8', fontSize: '1rem' }}>
                                    Welcome to the core module. In this session, we dive deep into the architecture of the Aether Campus. 
                                    Learn how the 3D navigational structure connects seamlessly with the 2D information layer 
                                    using advanced React state synchronization and GSAP-powered spatial transitions.
                                </p>
                            </div>

                            {/* Command Bar */}
                            <div style={{ marginTop: 'auto', display: 'flex', gap: '1rem', paddingTop: '2rem' }}>
                                <button className="back-button glass"><Eye size={18} /> PREVIEW SCENE</button>
                                <button className="back-button glass"><Volume2 size={18} /> AUDIO LOGS</button>
                            </div>
                        </motion.div>

                        {/* Right: Sidebar / Data Stream */}
                        <motion.div 
                            initial={{ x: 30, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ delay: 0.6 }}
                            style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
                        >
                            {/* Neural Sync Status */}
                            <div className="glass" style={{ padding: '1.5rem', background: 'rgba(188, 19, 254, 0.05)', borderColor: 'var(--accent-purple)' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                                    <span style={{ fontSize: '0.8rem', fontWeight: 800 }}>NEURAL SYNC</span>
                                    <span style={{ color: 'var(--accent-purple)', fontWeight: 800 }}>88.4%</span>
                                </div>
                                <div style={{ width: '100%', height: '4px', background: 'rgba(255,255,255,0.1)', borderRadius: '2px' }}>
                                    <motion.div 
                                        initial={{ width: '0%' }}
                                        animate={{ width: '88.4%' }}
                                        transition={{ duration: 2, ease: "easeInOut" }}
                                        style={{ height: '100%', background: 'linear-gradient(to right, var(--accent-purple), var(--accent-blue))', borderRadius: '2px' }}
                                    ></motion.div>
                                </div>
                            </div>

                            {/* Assets & Data Modules */}
                            <div className="glass" style={{ flexGrow: 1, padding: '1.5rem', overflowY: 'auto' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.5rem' }}>
                                    <FileText size={18} color="var(--accent-cyan)" />
                                    <h4 style={{ textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.9rem' }}>Resource Streams</h4>
                                </div>
                                
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                    {[1, 2, 3, 4, 5].map(idx => (
                                        <motion.div 
                                            key={idx} 
                                            whileHover={{ x: 5, background: 'rgba(255,255,255,0.05)' }}
                                            style={{ padding: '1rem', borderRadius: '4px', background: 'rgba(255,255,255,0.02)', border: '1px solid var(--glass-border)', cursor: 'pointer', transition: 'all 0.3s' }}
                                        >
                                            <div style={{ fontSize: '0.9rem', fontWeight: 600 }}>0{idx}_CORE_ASSET.DAT</div>
                                            <div style={{ fontSize: '0.7rem', color: 'var(--text-dim)', marginTop: '0.4rem' }}>ENCRYPTED • REVISION 2.1</div>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>

                            <button className="back-button glass" style={{ width: '100%', justifyContent: 'center', padding: '1.2rem', borderColor: 'var(--accent-cyan)' }}>
                                <MessageSquare size={18} />
                                CONNECT TO PROFESSOR
                            </button>
                            
                        </motion.div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default Classroom;
