import React from 'react';
import { Link } from 'react-router-dom';
import ProgressBar from './ProgressBar';
import { useProjects } from '../context/ProjectContext';

const ProjectCard = ({ project, showActions = true }) => {
  const { calculateProgress } = useProjects();
  const progress = calculateProgress(project.milestones);

  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
      <div className="flex justify-between items-start mb-3">
        <h3 className="text-xl font-bold text-gray-800">{project.title}</h3>
        <span className={`px-3 py-1 rounded-full text-sm ${
          project.status === 'Completed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
        }`}>
          {project.status}
        </span>
      </div>
      
      <p className="text-gray-600 mb-4 line-clamp-2">{project.description}</p>
      
      <div className="mb-4">
        <div className="flex flex-wrap gap-2 mb-3">
          {project.technologies.slice(0, 3).map((tech, index) => (
            <span key={index} className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm">
              {tech}
            </span>
          ))}
          {project.technologies.length > 3 && (
            <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-sm">
              +{project.technologies.length - 3} more
            </span>
          )}
        </div>
        
        <ProgressBar progress={progress} />
      </div>
      
      {showActions && (
        <div className="flex space-x-2">
          <Link
            to={`/project/${project.id}`}
            className="flex-1 bg-blue-600 text-white py-2 rounded text-center hover:bg-blue-700"
          >
            View Details
          </Link>
          <Link
            to={`/student/edit-project/${project.id}`}
            className="flex-1 bg-gray-600 text-white py-2 rounded text-center hover:bg-gray-700"
          >
            Edit
          </Link>
        </div>
      )}
    </div>
  );
};

export default ProjectCard;
