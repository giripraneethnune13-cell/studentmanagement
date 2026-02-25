import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useProjects } from '../context/ProjectContext';
import ProgressBar from '../components/ProgressBar';

const ProjectDetails = () => {
  const { id } = useParams();
  const { getProjectById, calculateProgress } = useProjects();
  const project = getProjectById(id);

  if (!project) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Project Not Found</h2>
          <Link to="/" className="text-blue-600 hover:underline">Go Home</Link>
        </div>
      </div>
    );
  }

  const progress = calculateProgress(project.milestones);

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        <Link to="/student/dashboard" className="text-blue-600 hover:underline mb-4 inline-block">
          ← Back to Dashboard
        </Link>
        
        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="flex justify-between items-start mb-6">
            <h1 className="text-3xl font-bold text-gray-800">{project.title}</h1>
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
            <h3 className="text-lg font-semibold mb-2">Role</h3>
            <p className="text-gray-700">{project.role}</p>
          </div>
          
          <div className="mb-6 grid md:grid-cols-2 gap-4">
            {project.githubLink && (
              <div>
                <h3 className="text-lg font-semibold mb-2">GitHub Repository</h3>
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
            <h3 className="text-lg font-semibold mb-4">Project Progress</h3>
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
          
          {project.feedback && (
            <div className="mb-6 p-4 bg-blue-50 rounded">
              <h3 className="text-lg font-semibold mb-2">Instructor Feedback</h3>
              <p className="text-gray-700">{project.feedback}</p>
            </div>
          )}
          
          {project.approved && (
            <div className="p-4 bg-green-50 border border-green-200 rounded">
              <p className="text-green-800 font-medium">✓ This project has been approved</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectDetails;
