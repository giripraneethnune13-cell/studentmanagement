import React from 'react';
import { Link } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import ProjectCard from '../components/ProjectCard';
import { useProjects } from '../context/ProjectContext';
import { useAuth } from '../context/AuthContext';

const StudentDashboard = () => {
  const { projects } = useProjects();
  const { user } = useAuth();
  
  const myProjects = projects.filter(p => p.studentId === user.id);
  const completedCount = myProjects.filter(p => p.status === 'Completed').length;
  const inProgressCount = myProjects.filter(p => p.status === 'In Progress').length;

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar role="student" />
      
      <div className="flex-1 p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Student Dashboard</h1>
          <p className="text-gray-600">Welcome back, {user.name}!</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow">
            <div className="text-3xl mb-2">📁</div>
            <h3 className="text-2xl font-bold">{myProjects.length}</h3>
            <p className="text-gray-600">Total Projects</p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow">
            <div className="text-3xl mb-2">⏳</div>
            <h3 className="text-2xl font-bold">{inProgressCount}</h3>
            <p className="text-gray-600">In Progress</p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow">
            <div className="text-3xl mb-2">✅</div>
            <h3 className="text-2xl font-bold">{completedCount}</h3>
            <p className="text-gray-600">Completed</p>
          </div>
        </div>

        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">My Projects</h2>
          <Link
            to="/student/create-project"
            className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
          >
            + Add Project
          </Link>
        </div>

        {myProjects.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-12 text-center">
            <div className="text-6xl mb-4">📂</div>
            <h3 className="text-xl font-bold mb-2">No Projects Yet</h3>
            <p className="text-gray-600 mb-4">Start by creating your first project</p>
            <Link
              to="/student/create-project"
              className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 inline-block"
            >
              Create Project
            </Link>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {myProjects.map(project => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentDashboard;
