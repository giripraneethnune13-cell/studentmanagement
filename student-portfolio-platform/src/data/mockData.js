// Mock user data
export const mockUsers = {
  student: {
    id: 1,
    name: 'Praneeth',
    username: 'student',
    email: 'praneeth@student.edu',
    role: 'student',
    skills: ['React', 'JavaScript', 'Node.js', 'MongoDB', 'HTML', 'CSS']
  },
  admin: {
    id: 2,
    name: 'Admin User',
    username: 'admin',
    email: 'admin@school.edu',
    role: 'admin'
  }
};

// Mock project data
export const mockProjects = [
  {
    id: 1,
    studentId: 1,
    title: 'E-Commerce Website',
    description: 'A full-featured online shopping platform with cart and payment integration. Users can browse products, add items to cart, and complete purchases securely.',
    technologies: ['React', 'Node.js', 'MongoDB', 'Stripe', 'Express'],
    role: 'Full Stack Developer',
    githubLink: 'https://github.com/student/ecommerce',
    deploymentLink: 'https://ecommerce-demo.netlify.app',
    milestones: [
      { id: 1, title: 'Setup project structure and dependencies', completed: true },
      { id: 2, title: 'Build product catalog with filtering', completed: true },
      { id: 3, title: 'Implement shopping cart functionality', completed: true },
      { id: 4, title: 'Integrate Stripe payment gateway', completed: false },
      { id: 5, title: 'Deploy to production and testing', completed: false }
    ],
    status: 'In Progress',
    feedback: '',
    approved: false,
    createdAt: '2024-01-15'
  },
  {
    id: 2,
    studentId: 1,
    title: 'Weather Dashboard',
    description: 'Real-time weather application with location-based forecasts, interactive charts, and 7-day predictions. Features include current conditions, hourly forecast, and weather alerts.',
    technologies: ['React', 'OpenWeather API', 'Chart.js', 'Tailwind CSS'],
    role: 'Frontend Developer',
    githubLink: 'https://github.com/student/weather-app',
    deploymentLink: 'https://weather-dashboard-demo.netlify.app',
    milestones: [
      { id: 1, title: 'API integration and data fetching', completed: true },
      { id: 2, title: 'UI design and responsive layout', completed: true },
      { id: 3, title: 'Add interactive charts and graphs', completed: true },
      { id: 4, title: 'Testing and bug fixes', completed: true }
    ],
    status: 'Completed',
    feedback: 'Excellent work! Clean UI and smooth functionality. The charts are well-implemented and the responsive design works great on all devices.',
    approved: true,
    createdAt: '2024-01-10'
  }
];

export default { mockUsers, mockProjects };
