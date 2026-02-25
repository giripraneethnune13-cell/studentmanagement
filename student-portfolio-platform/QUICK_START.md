# Quick Start Guide

Get up and running with the Student Portfolio Platform in minutes!

## 🚀 Installation (3 steps)

1. **Navigate to project folder:**
```bash
cd student-portfolio-platform
```

2. **Install dependencies:**
```bash
npm install
```

3. **Start the app:**
```bash
npm start
```

The app will open at [http://localhost:3000](http://localhost:3000)

## 🔐 Login Credentials

### Student Account
```
Username: student
Password: student123
```

### Admin Account
```
Username: admin
Password: admin123
```

## 📋 Quick Tour

### As a Student:

1. **Login** with student credentials
2. **Dashboard** - See your projects overview
3. **Create Project** - Click "+ Add Project" button
4. **Fill the form:**
   - Project title
   - Description
   - Technologies (comma-separated)
   - Your role
   - GitHub link (optional)
   - Deployment link (optional)
   - Add milestones
5. **Submit** - Your project is created!
6. **Edit Project** - Click "Edit" on any project card
7. **Portfolio** - Click "My Portfolio" in sidebar to see your public portfolio

### As an Admin:

1. **Login** with admin credentials
2. **Dashboard** - See all student projects
3. **Filter** - Use filter buttons (All, In Progress, Completed)
4. **Review** - Click "Review Project" on any project
5. **Provide Feedback** - Write your feedback in the text area
6. **Approve or Request Changes** - Click appropriate button
7. **Done** - Student will see your feedback

## 🎯 Key Features to Try

### Student Features:
- ✅ Create a new project with milestones
- ✅ Edit project and mark milestones complete
- ✅ Watch progress bar update automatically
- ✅ View your portfolio page
- ✅ Check project details

### Admin Features:
- ✅ View all projects
- ✅ Filter by status
- ✅ Review project details
- ✅ Add feedback
- ✅ Approve projects

## 📱 Test Responsive Design

1. Open browser DevTools (F12)
2. Click device toolbar icon
3. Try different screen sizes:
   - Mobile (375px)
   - Tablet (768px)
   - Desktop (1024px+)

## 🎨 Customization Tips

### Change Colors:
Edit `tailwind.config.js`:
```javascript
theme: {
  extend: {
    colors: {
      primary: '#your-color',
    }
  }
}
```

### Add More Mock Projects:
Edit `src/context/ProjectContext.js` - add to `initialProjects` array

### Modify Navigation:
Edit `src/components/Sidebar.js` - update links arrays

## 🐛 Troubleshooting

### Port Already in Use?
```bash
# Kill process on port 3000 (Windows)
npx kill-port 3000

# Or use different port
PORT=3001 npm start
```

### Dependencies Error?
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Build Fails?
```bash
# Clear cache
npm cache clean --force
npm install
npm start
```

## 📦 Build for Production

```bash
npm run build
```

Creates optimized build in `build/` folder.

## 🚀 Deploy

### Vercel (Easiest):
```bash
npm i -g vercel
vercel
```

### Netlify:
1. Build: `npm run build`
2. Drag `build` folder to netlify.com

See `DEPLOYMENT.md` for detailed instructions.

## 📚 Project Structure

```
src/
├── components/     # Reusable UI components
├── context/        # State management
├── pages/          # Page components
├── data/           # Mock data
├── App.js          # Main app
└── index.js        # Entry point
```

## 🎓 Learning Path

1. **Start with:** `src/App.js` - See routing setup
2. **Then check:** `src/context/` - Understand state management
3. **Explore:** `src/pages/` - See page implementations
4. **Study:** `src/components/` - Learn reusable components

## 💡 Tips

- **Mock Data:** All data resets on page refresh
- **No Backend:** Everything runs in browser
- **Easy to Extend:** Add features by creating new components
- **Tailwind CSS:** Use utility classes for styling
- **Context API:** Centralized state management

## 🎯 Next Steps

1. ✅ Run the app locally
2. ✅ Test both user roles
3. ✅ Create some projects
4. ✅ Review the code
5. ✅ Customize as needed
6. ✅ Deploy to production

## 📞 Need Help?

- Check `README.md` for detailed documentation
- See `FEATURES.md` for complete feature list
- Read `DEPLOYMENT.md` for deployment guide
- Review code comments in source files

## 🎉 You're Ready!

Start exploring the platform and building amazing projects!

**Happy Coding! 🚀**
