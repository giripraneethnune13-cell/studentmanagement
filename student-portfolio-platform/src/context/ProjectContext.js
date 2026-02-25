import React, { createContext, useContext, useState } from 'react';

const ProjectContext = createContext();

export const useProjects = () => {
  const context = useContext(ProjectContext);
  if (!context) {
    throw new Error('useProjects must be used within ProjectProvider');
  }
  return context;
};

const initialProjects = [
  {
    id: 1,
    studentId: 1,
    title: 'E-Commerce Website',
    description: 'A full-featured online shopping platform with cart and payment integration',
    technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    role: 'Full Stack Developer',
    githubLink: 'https://github.com/student/ecommerce',
    deploymentLink: 'https://ecommerce-demo.netlify.app',
    milestones: [
      { id: 1, title: 'Setup project structure', completed: true },
      { id: 2, title: 'Build product catalog', completed: true },
      { id: 3, title: 'Implement cart functionality', completed: true },
      { id: 4, title: 'Payment integration', completed: false },
      { id: 5, title: 'Deploy to production', completed: false }
    ],
    status: 'In Progress',
    feedback: '',
    approved: false
  },
  {
    id: 2,
    studentId: 1,
    title: 'Weather Dashboard',
    description: 'Real-time weather application with location-based forecasts',
    technologies: ['React', 'OpenWeather API', 'Chart.js'],
    role: 'Frontend Developer',
    githubLink: 'https://github.com/student/weather-app',
    deploymentLink: 'https://weather-dashboard-demo.netlify.app',
    milestones: [
      { id: 1, title: 'API integration', completed: true },
      { id: 2, title: 'UI design', completed: true },
      { id: 3, title: 'Add charts', completed: true },
      { id: 4, title: 'Testing', completed: true }
    ],
    status: 'Completed',
    feedback: 'Excellent work! Clean UI and smooth functionality.',
    approved: true
  }
];

export const ProjectProvider = ({ children }) => {
  const [projects, setProjects] = useState(initialProjects);

  const addProject = (project) => {
    const newProject = {
      ...project,
      id: projects.length + 1,
      studentId: 1,
      status: 'In Progress',
      feedback: '',
      approved: false
    };
    setProjects([...projects, newProject]);
    return newProject;
  };

  const updateProject = (id, updatedData) => {
    setProjects(projects.map(p => p.id === id ? { ...p, ...updatedData } : p));
  };

  const deleteProject = (id) => {
    setProjects(projects.filter(p => p.id !== id));
  };

  const getProjectById = (id) => {
    return projects.find(p => p.id === parseInt(id));
  };

  const calculateProgress = (milestones) => {
    if (!milestones || milestones.length === 0) return 0;
    const completed = milestones.filter(m => m.completed).length;
    return Math.round((completed / milestones.length) * 100);
  };

  return (
    <ProjectContext.Provider value={{
      projects,
      addProject,
      updateProject,
      deleteProject,
      getProjectById,
      calculateProgress
    }}>
      {children}
    </ProjectContext.Provider>
  );
};
