import React, { createContext, useState, useEffect } from 'react';

export const ProjectContext = createContext();

const DEMO_PROJECTS = [];

// Helper function to initialize projects from localStorage
const initializeProjects = () => {
  try {
    const savedProjects = localStorage.getItem('projects');
    if (savedProjects) {
      const parsed = JSON.parse(savedProjects);
      // Verify it's a valid array
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (error) {
    console.error('Error loading projects from localStorage:', error);
  }
  // Return demo projects as default
  return DEMO_PROJECTS;
};

export const ProjectProvider = ({ children }) => {
  const [projects, setProjects] = useState(initializeProjects);
  const [darkMode, setDarkMode] = useState(() => {
    const savedDarkMode = localStorage.getItem('darkMode');
    return savedDarkMode === 'true';
  });

  // Save projects to localStorage whenever they change
  useEffect(() => {
    try {
      localStorage.setItem('projects', JSON.stringify(projects));
      console.log('Projects saved to localStorage:', projects);
    } catch (error) {
      console.error('Error saving projects to localStorage:', error);
    }
  }, [projects]);

  // Save dark mode preference
  useEffect(() => {
    try {
      localStorage.setItem('darkMode', darkMode.toString());
    } catch (error) {
      console.error('Error saving dark mode preference:', error);
    }
  }, [darkMode]);

  const addProject = (project) => {
    const newProject = {
      id: Date.now(),
      ...project,
      tasks: [],
      reminders: [],
    };
    setProjects([...projects, newProject]);
    return newProject.id;
  };

  const updateProject = (projectId, updatedData) => {
    setProjects(
      projects.map((p) =>
        p.id === projectId ? { ...p, ...updatedData } : p
      )
    );
  };

  const deleteProject = (projectId) => {
    setProjects(projects.filter((p) => p.id !== projectId));
  };

  const getProjectById = (projectId) => {
    return projects.find((p) => p.id === projectId);
  };

  const addTask = (projectId, task) => {
    const project = getProjectById(projectId);
    if (project) {
      const newTask = {
        id: Date.now(),
        ...task,
      };
      const updatedTasks = [...project.tasks, newTask];
      updateProject(projectId, { tasks: updatedTasks });
      return newTask.id;
    }
  };

  const updateTask = (projectId, taskId, updatedData) => {
    const project = getProjectById(projectId);
    if (project) {
      const updatedTasks = project.tasks.map((t) =>
        t.id === taskId ? { ...t, ...updatedData } : t
      );
      updateProject(projectId, { tasks: updatedTasks });
    }
  };

  const deleteTask = (projectId, taskId) => {
    const project = getProjectById(projectId);
    if (project) {
      const updatedTasks = project.tasks.filter((t) => t.id !== taskId);
      updateProject(projectId, { tasks: updatedTasks });
    }
  };

  const addReminder = (projectId, reminder) => {
    const project = getProjectById(projectId);
    if (project) {
      const newReminder = {
        id: Date.now(),
        ...reminder,
      };
      const updatedReminders = [...project.reminders, newReminder];
      updateProject(projectId, { reminders: updatedReminders });
      return newReminder.id;
    }
  };

  const deleteReminder = (projectId, reminderId) => {
    const project = getProjectById(projectId);
    if (project) {
      const updatedReminders = project.reminders.filter(
        (r) => r.id !== reminderId
      );
      updateProject(projectId, { reminders: updatedReminders });
    }
  };

  const getCompletionPercentage = (projectId) => {
    const project = getProjectById(projectId);
    if (!project || project.tasks.length === 0) return 0;
    const completedTasks = project.tasks.filter(
      (t) => t.status === 'Done'
    ).length;
    return Math.round((completedTasks / project.tasks.length) * 100);
  };

  const reorderTasks = (projectId, sourceIndex, destinationIndex) => {
    const project = getProjectById(projectId);
    if (project && sourceIndex !== destinationIndex) {
      const newTasks = Array.from(project.tasks);
      const [movedTask] = newTasks.splice(sourceIndex, 1);
      newTasks.splice(destinationIndex, 0, movedTask);
      updateProject(projectId, { tasks: newTasks });
    }
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  const value = {
    projects,
    addProject,
    updateProject,
    deleteProject,
    getProjectById,
    addTask,
    updateTask,
    deleteTask,
    reorderTasks,
    addReminder,
    deleteReminder,
    getCompletionPercentage,
    darkMode,
    toggleDarkMode,
  };

  return (
    <ProjectContext.Provider value={value}>
      {children}
    </ProjectContext.Provider>
  );
};
