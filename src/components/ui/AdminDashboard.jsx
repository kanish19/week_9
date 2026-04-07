import React from 'react';
import { useApp } from '../world/Context';
import { LayoutGrid, Users, BookOpen, Clock, Activity, BarChart, Plus, ArrowUpRight } from 'lucide-react';

const AdminDashboard = () => {
    const { currentView, toggleAdmin } = useApp();

    if (currentView !== 'admin') return null;

    const stats = [
        { label: "Active Students", value: "1,245", growth: "+12.5%", color: "var(--accent-blue)" },
        { label: "Courses Enrolled", value: "8", growth: "+2.1%", color: "var(--accent-purple)" },
        { label: "Avg. Completion", value: "84%", growth: "+3.8%", color: "var(--accent-cyan)" },
        { label: "New Admissions", value: "32", growth: "+5.4%", color: "var(--accent-cyan)" },
    ];

    return (
        <div className="classroom-overlay visible" style={{ background: 'rgba(5, 5, 10, 0.95)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'var(--accent-purple)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                         <LayoutGrid size={24} color="white" />
                    </div>
                    <div>
                        <h2 style={{ fontSize: '1.4rem', fontWeight: 800 }}>Principal's Dashboard</h2>
                        <p style={{ fontSize: '0.8rem', color: 'var(--text-dim)' }}>Management Console • Campus A-1</p>
                    </div>
                </div>
                
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <button className="back-button" onClick={toggleAdmin}>
                         Close Management
                    </button>
                    <button className="back-button" style={{ background: 'var(--accent-blue)', color: 'white', border: 'none' }}>
                         <Plus size={18} />
                         New Course
                    </button>
                </div>
            </div>

            {/* Stats Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem', marginBottom: '2rem' }}>
                {stats.map((stat, i) => (
                    <div key={i} className="glass" style={{ padding: '1.5rem', position: 'relative', overflow: 'hidden' }}>
                        <div style={{ position: 'absolute', top: 0, right: 0, width: '100px', height: '100px', background: stat.color, opacity: 0.05, filter: 'blur(30px)', transform: 'translate(20%, -20%)' }}></div>
                        <div style={{ fontSize: '0.9rem', color: 'var(--text-dim)', marginBottom: '0.5rem' }}>{stat.label}</div>
                        <div style={{ display: 'flex', alignItems: 'flex-end', gap: '0.8rem' }}>
                            <span style={{ fontSize: '2rem', fontWeight: 700 }}>{stat.value}</span>
                            <span style={{ fontSize: '0.8rem', color: '#00ff88', marginBottom: '0.4rem', display: 'flex', alignItems: 'center' }}>
                                <ArrowUpRight size={14} />
                                {stat.growth}
                            </span>
                        </div>
                    </div>
                ))}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.5rem', flexGrow: 1 }}>
                
                {/* Main Activity Chart Area */}
                <div className="glass" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                        <h3>Performance Metrics</h3>
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                            {['7D', '1M', '3M', '1Y'].map(t => (
                                <button key={t} style={{ border: 'none', background: 'rgba(255,255,255,0.05)', color: 'var(--text-dim)', fontSize: '0.7rem', padding: '0.3rem 0.6rem', borderRadius: '4px', cursor: 'pointer' }}>
                                    {t}
                                </button>
                            ))}
                        </div>
                    </div>
                    
                    {/* Simulated Chart */}
                    <div style={{ flexGrow: 1, position: 'relative', borderBottom: '1px solid var(--glass-border)', borderLeft: '1px solid var(--glass-border)', display: 'flex', alignItems: 'flex-end', gap: '1rem', padding: '1rem' }}>
                         {[40, 70, 45, 90, 65, 80, 50, 95].map((h, i) => (
                             <div key={i} style={{ flexGrow: 1, height: `${h}%`, background: 'linear-gradient(to top, var(--accent-purple), var(--accent-blue))', borderRadius: '4px 4px 0 0', opacity: 0.8, transition: 'all 0.5s', position: 'relative' }}>
                                 <div style={{ position: 'absolute', top: '-1.5rem', left: '50%', transform: 'translateX(-50%)', fontSize: '0.6rem', color: 'var(--text-dim)' }}>{h}k</div>
                             </div>
                         ))}
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1rem', color: 'var(--text-dim)', fontSize: '0.8rem' }}>
                        <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span><span>Jul</span><span>Aug</span>
                    </div>
                </div>

                {/* Sidebar: Notifications/Recent activity */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div className="glass" style={{ padding: '1.2rem', flexGrow: 1 }}>
                        <h4 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Activity size={18} color="var(--accent-cyan)" />
                            Recent Activity
                        </h4>
                        
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {[
                                { user: "Sarah J.", action: "Enrolled in 3D Design", time: "2m ago" },
                                { user: "Mike T.", action: "Submitted Final Exam", time: "15m ago" },
                                { user: "Admin", action: "Updated course: AI", time: "1h ago" },
                                { user: "System", action: "Database maintenance", time: "3h ago" },
                            ].map((item, i) => (
                                <div key={i} style={{ display: 'flex', gap: '0.8rem', paddingBottom: '0.8rem', borderBottom: '1px solid var(--glass-border)' }}>
                                    <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                        <Users size={14} />
                                    </div>
                                    <div style={{ flexGrow: 1 }}>
                                        <div style={{ fontSize: '0.85rem', fontWeight: 600 }}>{item.user}</div>
                                        <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>{item.action}</div>
                                    </div>
                                    <div style={{ fontSize: '0.7rem', color: '#666' }}>{item.time}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default AdminDashboard;
