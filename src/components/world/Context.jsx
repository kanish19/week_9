import React, { createContext, useContext, useState } from 'react';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [currentView, setCurrentView] = useState('hallway'); 
  const [activeCourse, setActiveCourse] = useState(null);
  const [isNearDoor, setIsNearDoor] = useState(false);
  const [nearbyDoorId, setNearbyDoorId] = useState(null);
  const [cameraMode, setCameraMode] = useState('fpp'); 
  
  // 🔍 Search State
  const [searchTerm, setSearchTerm] = useState('');

  const enterClassroom = (course) => {
    setActiveCourse(course);
    setCurrentView('classroom');
  };

  const exitClassroom = () => {
    setActiveCourse(null);
    setCurrentView('hallway');
  };

  const toggleAdmin = () => {
    setCurrentView(prev => prev === 'admin' ? 'hallway' : 'admin');
  };

  const togglePerspective = () => {
    setCameraMode(prev => prev === 'fpp' ? 'god' : 'fpp');
  };

  return (
    <AppContext.Provider value={{
      currentView,
      setCurrentView,
      activeCourse,
      enterClassroom,
      exitClassroom,
      isNearDoor,
      setIsNearDoor,
      nearbyDoorId,
      setNearbyDoorId,
      toggleAdmin,
      cameraMode,
      setCameraMode,
      togglePerspective,
      searchTerm,
      setSearchTerm
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
