import React, { useContext, useState, useEffect } from 'react';
import './App.css';
import { ProjectProvider, ProjectContext } from './context/ProjectContext';
import Dashboard from './components/Dashboard';
import ProjectDetails from './components/ProjectDetails';
import Navbar from './components/Navbar';

function AppContent() {
  const { darkMode } = useContext(ProjectContext);
  const [selectedProjectId, setSelectedProjectId] = useState(null);

  // Apply dark mode to body element
  useEffect(() => {
    if (darkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }, [darkMode]);

  return (
    <div>
      <Navbar onHomeClick={() => setSelectedProjectId(null)} />
      <div className="container-fluid" style={{ paddingTop: '70px' }}>
        {selectedProjectId ? (
          <ProjectDetails
            projectId={selectedProjectId}
            onBack={() => setSelectedProjectId(null)}
          />
        ) : (
          <Dashboard onSelectProject={setSelectedProjectId} />
        )}
      </div>
    </div>
  );
}

function App() {
  return (
    <ProjectProvider>
      <AppContent />
    </ProjectProvider>
  );
}

export default App;
