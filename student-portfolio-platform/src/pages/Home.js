import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-800 mb-4">
            Student Project & Portfolio Management
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Showcase your projects, track progress, and build your professional portfolio
          </p>
          <Link
            to="/login"
            className="bg-blue-600 text-white px-8 py-3 rounded-lg text-lg hover:bg-blue-700 inline-block"
          >
            Get Started
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-4xl mb-4">📚</div>
            <h3 className="text-xl font-bold mb-2">Manage Projects</h3>
            <p className="text-gray-600">
              Create and organize your academic and personal projects in one place
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-4xl mb-4">📊</div>
            <h3 className="text-xl font-bold mb-2">Track Progress</h3>
            <p className="text-gray-600">
              Monitor milestones and visualize your project completion status
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-4xl mb-4">💼</div>
            <h3 className="text-xl font-bold mb-2">Build Portfolio</h3>
            <p className="text-gray-600">
              Create a professional portfolio to showcase your work to employers
            </p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-3xl font-bold text-center mb-8">How It Works</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-3 text-blue-600">For Students</h3>
              <ul className="space-y-2 text-gray-700">
                <li>✓ Create and manage your projects</li>
                <li>✓ Track milestones and progress</li>
                <li>✓ Build a professional portfolio</li>
                <li>✓ Receive feedback from instructors</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-3 text-green-600">For Admins</h3>
              <ul className="space-y-2 text-gray-700">
                <li>✓ View all student projects</li>
                <li>✓ Filter by completion status</li>
                <li>✓ Provide feedback and reviews</li>
                <li>✓ Approve completed projects</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
