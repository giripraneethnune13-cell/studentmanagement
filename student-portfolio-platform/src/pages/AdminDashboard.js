import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import ProjectCard from '../components/ProjectCard';
import { useProjects } from '../context/ProjectContext';

const AdminDashboard = () => {
  const { projects } = useProjects();
  const [filter, setFilter] = useState('all');

  const filteredProjects = projects.filter(p => {
    if (filter === 'all') return true;
    if (filter === 'completed') return p.status === 'Completed';
    if (filter === 'inprogress') return p.status === 'In Progress';
    return true;
  });

  const totalProjects = projects.length;
  const completedProjects = projects.filter(p => p.status === 'Completed').length;
  const inProgressProjects = projects.filter(p => p.status === 'In Progress').length;
  const approvedProjects = projects.filter(p => p.approved).length;

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar role="admin" />
      
      <div className="flex-1 p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Admin Dashboard</h1>
          <p className="text-gray-600">Manage and review student projects</p>
        </div>

        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow">
            <div className="text-3xl mb-2">📁</div>
            <h3 className="text-2xl font-bold">{totalProjects}</h3>
            <p className="text-gray-600">Total Projects</p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow">
            <div className="text-3xl mb-2">⏳</div>
            <h3 className="text-2xl font-bold">{inProgressProjects}</h3>
            <p className="text-gray-600">In Progress</p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow">
            <div className="text-3xl mb-2">✅</div>
            <h3 className="text-2xl font-bold">{completedProjects}</h3>
            <p className="text-gray-600">Completed</p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow">
            <div className="text-3xl mb-2">👍</div>
            <h3 className="text-2xl font-bold">{approvedProjects}</h3>
            <p className="text-gray-600">Approved</p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-bold mb-4">Filter Projects</h2>
          <div className="flex space-x-4">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded ${filter === 'all' ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}
            >
              All Projects
            </button>
            <button
              onClick={() => setFilter('inprogress')}
              className={`px-4 py-2 rounded ${filter === 'inprogress' ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}
            >
              In Progress
            </button>
            <button
              onClick={() => setFilter('completed')}
              className={`px-4 py-2 rounded ${filter === 'completed' ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}
            >
              Completed
            </button>
          </div>
        </div>

        <h2 className="text-2xl font-bold mb-6">All Student Projects</h2>
        
        {filteredProjects.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-12 text-center">
            <div className="text-6xl mb-4">📂</div>
            <h3 className="text-xl font-bold mb-2">No Projects Found</h3>
            <p className="text-gray-600">No projects match the selected filter</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map(project => (
              <div key={project.id}>
                <ProjectCard project={project} showActions={false} />
                <Link
                  to={`/admin/review/${project.id}`}
                  className="block mt-2 bg-green-600 text-white py-2 rounded text-center hover:bg-green-700"
                >
                  Review Project
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
