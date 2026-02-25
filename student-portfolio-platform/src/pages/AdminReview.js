import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { useProjects } from '../context/ProjectContext';
import ProgressBar from '../components/ProgressBar';

const AdminReview = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getProjectById, updateProject, calculateProgress } = useProjects();
  
  const project = getProjectById(id);
  const [feedback, setFeedback] = useState(project?.feedback || '');
  const [showSuccess, setShowSuccess] = useState(false);

  if (!project) {
    return <div>Project not found</div>;
  }

  const progress = calculateProgress(project.milestones);

  const handleApprove = () => {
    updateProject(parseInt(id), { feedback, approved: true });
    setShowSuccess(true);
    setTimeout(() => navigate('/admin/dashboard'), 2000);
  };

  const handleNeedsChanges = () => {
    updateProject(parseInt(id), { feedback, approved: false });
    setShowSuccess(true);
    setTimeout(() => navigate('/admin/dashboard'), 2000);
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar role="admin" />
      
      <div className="flex-1 p-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-800 mb-6">Review Project</h1>
          
          {showSuccess && (
            <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">
              Feedback submitted successfully!
            </div>
          )}
          
          <div className="bg-white rounded-lg shadow-lg p-8 mb-6">
            <div className="flex justify-between items-start mb-6">
              <h2 className="text-2xl font-bold text-gray-800">{project.title}</h2>
              <span className={`px-4 py-2 rounded-full text-sm font-medium ${
                project.status === 'Completed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
              }`}>
                {project.status}
              </span>
            </div>
            
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-2">Description</h3>
              <p className="text-gray-700">{project.description}</p>
            </div>
            
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-2">Technologies</h3>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech, index) => (
                  <span key={index} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
            
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-2">Student Role</h3>
              <p className="text-gray-700">{project.role}</p>
            </div>
            
            <div className="mb-6 grid md:grid-cols-2 gap-4">
              {project.githubLink && (
                <div>
                  <h3 className="text-lg font-semibold mb-2">GitHub</h3>
                  <a href={project.githubLink} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline break-all">
                    {project.githubLink}
                  </a>
                </div>
              )}
              
              {project.deploymentLink && (
                <div>
                  <h3 className="text-lg font-semibold mb-2">Live Demo</h3>
                  <a href={project.deploymentLink} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline break-all">
                    {project.deploymentLink}
                  </a>
                </div>
              )}
            </div>
            
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-4">Progress</h3>
              <ProgressBar progress={progress} />
            </div>
            
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-4">Milestones</h3>
              <div className="space-y-2">
                {project.milestones.map((milestone) => (
                  <div key={milestone.id} className="flex items-center p-3 bg-gray-50 rounded">
                    <input
                      type="checkbox"
                      checked={milestone.completed}
                      readOnly
                      className="mr-3"
                    />
                    <span className={milestone.completed ? 'line-through text-gray-500' : 'text-gray-700'}>
                      {milestone.title}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h3 className="text-xl font-bold mb-4">Provide Feedback</h3>
            
            <textarea
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              placeholder="Enter your feedback here..."
              className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 mb-4"
              rows="6"
            />
            
            <div className="flex space-x-4">
              <button
                onClick={handleApprove}
                className="flex-1 bg-green-600 text-white py-3 rounded hover:bg-green-700"
              >
                ✓ Approve Project
              </button>
              <button
                onClick={handleNeedsChanges}
                className="flex-1 bg-yellow-600 text-white py-3 rounded hover:bg-yellow-700"
              >
                ⚠ Needs Changes
              </button>
              <button
                onClick={() => navigate('/admin/dashboard')}
                className="flex-1 bg-gray-500 text-white py-3 rounded hover:bg-gray-600"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminReview;
