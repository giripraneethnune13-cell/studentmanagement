import React from 'react';
import { useProjects } from '../context/ProjectContext';
import { useAuth } from '../context/AuthContext';
import ProgressBar from '../components/ProgressBar';

const Portfolio = () => {
  const { projects, calculateProgress } = useProjects();
  const { user } = useAuth();
  
  const myProjects = projects.filter(p => p.studentId === user.id);
  const completedProjects = myProjects.filter(p => p.status === 'Completed');
  
  const skills = [...new Set(myProjects.flatMap(p => p.technologies))];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-4 py-12">
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <div className="text-center mb-8">
            <div className="w-24 h-24 bg-blue-600 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-4xl">
              {user.name.charAt(0)}
            </div>
            <h1 className="text-4xl font-bold text-gray-800 mb-2">{user.name}</h1>
            <p className="text-xl text-gray-600">Student Developer</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="text-center p-4 bg-blue-50 rounded">
              <div className="text-3xl font-bold text-blue-600">{myProjects.length}</div>
              <div className="text-gray-600">Total Projects</div>
            </div>
            <div className="text-center p-4 bg-green-50 rounded">
              <div className="text-3xl font-bold text-green-600">{completedProjects.length}</div>
              <div className="text-gray-600">Completed</div>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded">
              <div className="text-3xl font-bold text-purple-600">{skills.length}</div>
              <div className="text-gray-600">Technologies</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold mb-6">Skills & Technologies</h2>
          <div className="flex flex-wrap gap-3">
            {skills.map((skill, index) => (
              <span key={index} className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-4 py-2 rounded-full text-sm font-medium">
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-6">My Projects</h2>
          
          {myProjects.length === 0 ? (
            <div className="bg-white rounded-lg shadow p-12 text-center">
              <div className="text-6xl mb-4">📂</div>
              <h3 className="text-xl font-bold mb-2">No Projects Yet</h3>
              <p className="text-gray-600">Start building your portfolio by creating projects</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {myProjects.map(project => {
                const progress = calculateProgress(project.milestones);
                return (
                  <div key={project.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition">
                    <div className="h-40 bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white text-6xl">
                      {project.status === 'Completed' ? '✓' : '⏳'}
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                      <p className="text-gray-600 mb-4 line-clamp-2">{project.description}</p>
                      
                      <div className="mb-4">
                        <ProgressBar progress={progress} />
                      </div>
                      
                      <div className="flex flex-wrap gap-2 mb-4">
                        {project.technologies.slice(0, 3).map((tech, index) => (
                          <span key={index} className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs">
                            {tech}
                          </span>
                        ))}
                      </div>
                      
                      <div className="flex space-x-2">
                        {project.githubLink && (
                          <a
                            href={project.githubLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 bg-gray-800 text-white py-2 rounded text-center text-sm hover:bg-gray-900"
                          >
                            GitHub
                          </a>
                        )}
                        {project.deploymentLink && (
                          <a
                            href={project.deploymentLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 bg-blue-600 text-white py-2 rounded text-center text-sm hover:bg-blue-700"
                          >
                            Live Demo
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Portfolio;
