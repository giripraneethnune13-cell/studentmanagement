import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import FormInput from '../components/FormInput';
import { useProjects } from '../context/ProjectContext';

const EditProject = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getProjectById, updateProject } = useProjects();
  
  const project = getProjectById(id);
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    technologies: '',
    role: '',
    githubLink: '',
    deploymentLink: ''
  });
  
  const [milestones, setMilestones] = useState([]);

  useEffect(() => {
    if (project) {
      setFormData({
        title: project.title,
        description: project.description,
        technologies: project.technologies.join(', '),
        role: project.role,
        githubLink: project.githubLink,
        deploymentLink: project.deploymentLink
      });
      setMilestones(project.milestones);
    }
  }, [project]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleMilestoneChange = (id, field, value) => {
    setMilestones(milestones.map(m => 
      m.id === id ? { ...m, [field]: value } : m
    ));
  };

  const addMilestone = () => {
    setMilestones([...milestones, { id: Date.now(), title: '', completed: false }]);
  };

  const removeMilestone = (id) => {
    if (milestones.length > 1) {
      setMilestones(milestones.filter(m => m.id !== id));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const updatedProject = {
      ...formData,
      technologies: formData.technologies.split(',').map(t => t.trim()),
      milestones: milestones.filter(m => m.title.trim() !== '')
    };
    
    updateProject(parseInt(id), updatedProject);
    navigate('/student/dashboard');
  };

  if (!project) {
    return <div>Project not found</div>;
  }

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar role="student" />
      
      <div className="flex-1 p-8">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-800 mb-6">Edit Project</h1>
          
          <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow p-6">
            <FormInput
              label="Project Title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter project title"
              required
            />
            
            <FormInput
              label="Description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe your project"
              textarea
              required
            />
            
            <FormInput
              label="Technologies Used"
              name="technologies"
              value={formData.technologies}
              onChange={handleChange}
              placeholder="React, Node.js, MongoDB (comma separated)"
              required
            />
            
            <FormInput
              label="Your Role"
              name="role"
              value={formData.role}
              onChange={handleChange}
              placeholder="e.g., Full Stack Developer"
              required
            />
            
            <FormInput
              label="GitHub Link"
              name="githubLink"
              type="url"
              value={formData.githubLink}
              onChange={handleChange}
              placeholder="https://github.com/username/repo"
            />
            
            <FormInput
              label="Deployment Link"
              name="deploymentLink"
              type="url"
              value={formData.deploymentLink}
              onChange={handleChange}
              placeholder="https://your-project.netlify.app"
            />
            
            <div className="mb-4">
              <label className="block text-gray-700 font-medium mb-2">
                Milestones <span className="text-red-500">*</span>
              </label>
              
              {milestones.map((milestone, index) => (
                <div key={milestone.id} className="flex items-center mb-2">
                  <input
                    type="checkbox"
                    checked={milestone.completed}
                    onChange={(e) => handleMilestoneChange(milestone.id, 'completed', e.target.checked)}
                    className="mr-2"
                  />
                  <input
                    type="text"
                    value={milestone.title}
                    onChange={(e) => handleMilestoneChange(milestone.id, 'title', e.target.value)}
                    placeholder={`Milestone ${index + 1}`}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => removeMilestone(milestone.id)}
                    className="ml-2 px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
                    disabled={milestones.length === 1}
                  >
                    Remove
                  </button>
                </div>
              ))}
              
              <button
                type="button"
                onClick={addMilestone}
                className="mt-2 px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
              >
                + Add Milestone
              </button>
            </div>
            
            <div className="flex space-x-4">
              <button
                type="submit"
                className="flex-1 bg-blue-600 text-white py-3 rounded hover:bg-blue-700"
              >
                Update Project
              </button>
              <button
                type="button"
                onClick={() => navigate('/student/dashboard')}
                className="flex-1 bg-gray-500 text-white py-3 rounded hover:bg-gray-600"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EditProject;
