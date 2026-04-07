import React from 'react';
import { AppProvider } from './components/world/Context';
import Experience from './components/world/Experience';
import HUD from './components/ui/HUD';
import Classroom from './components/ui/Classroom';
import AdminDashboard from './components/ui/AdminDashboard';

import WebGLCheck from './components/ui/WebGLCheck';

function App() {
  return (
    <AppProvider>
      <div className="app-container" style={{ width: '100vw', height: '100vh', position: 'relative' }}>
        
        {/* 3D World Layer */}
        <WebGLCheck>
          <Experience />
        </WebGLCheck>

        {/* 2D UI Layers */}
        <HUD />
        <Classroom />
        <AdminDashboard />

      </div>
    </AppProvider>
  );
}

export default App;
