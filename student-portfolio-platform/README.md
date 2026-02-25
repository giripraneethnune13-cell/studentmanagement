# Student Project & Portfolio Management Platform

A React-based frontend web application for managing student projects and building professional portfolios.

## 🚀 Features

### For Students
- ✅ Create and manage projects
- ✅ Track project milestones with progress bars
- ✅ Edit project details and update progress
- ✅ Build a professional portfolio page
- ✅ Receive feedback from instructors
- ✅ View project approval status

### For Admins (Teachers)
- ✅ View all student projects
- ✅ Filter projects by status (All, In Progress, Completed)
- ✅ Review project details
- ✅ Provide feedback to students
- ✅ Approve or request changes for projects

## 🛠️ Tech Stack

- **React** - Frontend framework
- **React Router DOM** - Navigation and routing
- **Context API** - State management
- **Tailwind CSS** - Styling
- **Mock Data** - No backend required

## 📁 Project Structure

```
src/
├── components/          # Reusable components
│   ├── FormInput.js
│   ├── Modal.js
│   ├── Navbar.js
│   ├── ProgressBar.js
│   ├── ProjectCard.js
│   ├── ProtectedRoute.js
│   └── Sidebar.js
├── context/            # Context providers
│   ├── AuthContext.js
│   └── ProjectContext.js
├── pages/              # Page components
│   ├── AdminDashboard.js
│   ├── AdminReview.js
│   ├── CreateProject.js
│   ├── EditProject.js
│   ├── Home.js
│   ├── Login.js
│   ├── NotFound.js
│   ├── Portfolio.js
│   ├── ProjectDetails.js
│   └── StudentDashboard.js
├── App.js              # Main app component
├── index.js            # Entry point
└── index.css           # Global styles
```

## 🚦 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd student-portfolio-platform
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 🔐 Demo Credentials

### Student Account
- **Username:** `student`
- **Password:** `student123`
- **Name:** Praneeth

### Admin Account
- **Username:** `admin`
- **Password:** `admin123`

## 📄 Pages Overview

### Public Pages
- **Home** (`/`) - Landing page with platform overview
- **Login** (`/login`) - Authentication page

### Student Pages (Protected)
- **Dashboard** (`/student/dashboard`) - Overview of all projects
- **Create Project** (`/student/create-project`) - Form to create new project
- **Edit Project** (`/student/edit-project/:id`) - Edit existing project
- **Portfolio** (`/student/portfolio`) - Public portfolio view

### Admin Pages (Protected)
- **Dashboard** (`/admin/dashboard`) - View all student projects
- **Review Project** (`/admin/review/:id`) - Review and provide feedback

### Shared Pages
- **Project Details** (`/project/:id`) - Detailed project view
- **404** (`*`) - Not found page

## 🎨 Key Features Explained

### Role-Based Access Control
- Uses Context API to manage user authentication
- Protected routes ensure only authorized users can access specific pages
- Automatic redirection based on user role

### Project Management
- Create projects with title, description, technologies, and milestones
- Track progress with visual progress bars
- Edit projects and update milestone completion
- View detailed project information

### Milestone Tracking
- Add/remove milestones dynamically
- Mark milestones as complete
- Auto-calculate project progress percentage
- Visual progress indicators

### Admin Review System
- View all student projects
- Filter by completion status
- Provide detailed feedback
- Approve or request changes

### Portfolio Page
- Professional layout showcasing student work
- Display skills and technologies
- Project cards with links to GitHub and live demos
- Responsive design

## 🎯 Mock Data

The application uses mock data stored in Context API:
- Pre-populated with 2 sample projects
- All data persists in browser session (resets on refresh)
- Easy to extend with more sample data

## 📱 Responsive Design

- Mobile-first approach
- Responsive grid layouts
- Optimized for all screen sizes
- Touch-friendly interface

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow the prompts

### Deploy to Netlify
1. Build the project: `npm run build`
2. Drag and drop the `build` folder to Netlify
3. Or connect your GitHub repository

## 🔧 Customization

### Adding More Mock Data
Edit `src/context/ProjectContext.js` and add more projects to `initialProjects` array.

### Changing Theme Colors
Edit `tailwind.config.js` to customize colors and theme.

### Adding New Features
- Create new components in `src/components/`
- Add new pages in `src/pages/`
- Update routes in `src/App.js`

## 📝 Future Enhancements

- Image upload for projects
- Export portfolio as PDF
- Search and filter functionality
- Project categories/tags
- Student profiles
- Email notifications
- Dark mode

## 🤝 Contributing

This is a demo project. Feel free to fork and customize for your needs!

## 📄 License

MIT License - feel free to use this project for learning and development.

## 👨‍💻 Author

Built with ❤️ using React and Tailwind CSS
"# student_management_project" 
"# student_management_project" 
"# student_project" 
