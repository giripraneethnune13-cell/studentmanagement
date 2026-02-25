# Commands Reference

Quick reference for all commands and shortcuts.

## 🚀 NPM Commands

### Development
```bash
# Start development server
npm start

# Runs on http://localhost:3000
# Hot reload enabled
# Opens browser automatically
```

### Production
```bash
# Create production build
npm run build

# Output: build/ folder
# Optimized and minified
# Ready for deployment
```

### Testing
```bash
# Run tests (if configured)
npm test

# Run tests in watch mode
npm test -- --watch
```

### Other
```bash
# Install dependencies
npm install

# Update dependencies
npm update

# Check for outdated packages
npm outdated

# Clean install
rm -rf node_modules package-lock.json
npm install
```

## 🔧 Useful Commands

### Port Management
```bash
# Kill process on port 3000 (Windows)
npx kill-port 3000

# Use different port
set PORT=3001 && npm start
```

### Cache Management
```bash
# Clear npm cache
npm cache clean --force

# Clear React cache
rm -rf node_modules/.cache
```

### Build Analysis
```bash
# Analyze bundle size
npm run build
npx source-map-explorer 'build/static/js/*.js'
```

## 📦 Deployment Commands

### Vercel
```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel

# Deploy to production
vercel --prod
```

### Netlify
```bash
# Install Netlify CLI
npm i -g netlify-cli

# Login
netlify login

# Deploy
netlify deploy

# Deploy to production
netlify deploy --prod
```

### GitHub Pages
```bash
# Install gh-pages
npm install --save-dev gh-pages

# Add to package.json scripts:
# "predeploy": "npm run build"
# "deploy": "gh-pages -d build"

# Deploy
npm run deploy
```

### Firebase
```bash
# Install Firebase CLI
npm install -g firebase-tools

# Login
firebase login

# Initialize
firebase init

# Deploy
firebase deploy
```

## 🎨 Tailwind Commands

### Generate Config
```bash
# Create tailwind.config.js
npx tailwindcss init

# Create with full config
npx tailwindcss init --full
```

### Build CSS
```bash
# Build Tailwind CSS
npx tailwindcss -i ./src/index.css -o ./dist/output.css

# Watch mode
npx tailwindcss -i ./src/index.css -o ./dist/output.css --watch
```

## 🔍 Debugging Commands

### Check for Issues
```bash
# Check for security vulnerabilities
npm audit

# Fix vulnerabilities
npm audit fix

# Force fix (may break things)
npm audit fix --force
```

### Lint and Format
```bash
# Run ESLint (if configured)
npm run lint

# Fix ESLint issues
npm run lint -- --fix
```

## 📱 Browser Commands

### Open in Browser
```bash
# Windows
start http://localhost:3000

# Mac
open http://localhost:3000

# Linux
xdg-open http://localhost:3000
```

### DevTools Shortcuts
```
F12 - Open DevTools
Ctrl+Shift+I - Open DevTools
Ctrl+Shift+C - Inspect Element
Ctrl+Shift+M - Toggle Device Toolbar
Ctrl+Shift+J - Open Console
```

## 🗂️ File Operations

### Create Files
```bash
# Create component
echo. > src/components/NewComponent.js

# Create page
echo. > src/pages/NewPage.js

# Create context
echo. > src/context/NewContext.js
```

### View Files
```bash
# List files
dir /s /b src

# Tree view (if tree installed)
tree src
```

## 🔄 Git Commands

### Basic Operations
```bash
# Initialize git
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit"

# Push to GitHub
git remote add origin <your-repo-url>
git branch -M main
git push -u origin main
```

### Branch Operations
```bash
# Create branch
git checkout -b feature/new-feature

# Switch branch
git checkout main

# Merge branch
git merge feature/new-feature

# Delete branch
git branch -d feature/new-feature
```

## 📊 Project Commands

### View Project Info
```bash
# View package.json
type package.json

# View dependencies
npm list --depth=0

# View outdated packages
npm outdated
```

### Update Project
```bash
# Update React
npm install react@latest react-dom@latest

# Update React Router
npm install react-router-dom@latest

# Update all dependencies
npm update
```

## 🎯 Quick Actions

### Full Reset
```bash
# Complete project reset
rm -rf node_modules package-lock.json
npm cache clean --force
npm install
npm start
```

### Fresh Build
```bash
# Clean and build
rm -rf build
npm run build
```

### Deploy Pipeline
```bash
# Test → Build → Deploy
npm test
npm run build
vercel --prod
```

## 🔐 Environment Setup

### Create .env File
```bash
# Create .env
echo REACT_APP_API_URL=http://localhost:3000 > .env

# Add to .gitignore
echo .env >> .gitignore
```

### Load Environment Variables
```javascript
// In your code
const apiUrl = process.env.REACT_APP_API_URL;
```

## 📝 Documentation Commands

### Generate Docs
```bash
# View README
type README.md

# View all docs
dir *.md
```

## 🎨 Customization Commands

### Add Dependencies
```bash
# Add Axios
npm install axios

# Add React Icons
npm install react-icons

# Add Date library
npm install date-fns

# Add Form library
npm install react-hook-form
```

### Remove Dependencies
```bash
# Remove package
npm uninstall package-name

# Remove and save
npm uninstall --save package-name
```

## 🚦 Status Commands

### Check Status
```bash
# Node version
node --version

# NPM version
npm --version

# Check if port is in use
netstat -ano | findstr :3000

# Check running processes
tasklist | findstr node
```

## 💡 Pro Tips

### Aliases (Add to .bashrc or .zshrc)
```bash
alias ns="npm start"
alias nb="npm run build"
alias ni="npm install"
alias nid="npm install --save-dev"
```

### Package.json Scripts
```json
{
  "scripts": {
    "start": "react-scripts start",
    "build": "react-scripts build",
    "test": "react-scripts test",
    "eject": "react-scripts eject",
    "deploy": "npm run build && vercel --prod",
    "clean": "rm -rf node_modules build",
    "fresh": "npm run clean && npm install"
  }
}
```

## 🎉 Most Used Commands

```bash
# Daily workflow
npm start              # Start development
npm run build          # Build for production
git add .              # Stage changes
git commit -m "msg"    # Commit changes
git push               # Push to remote
vercel                 # Deploy
```

## 📞 Help Commands

```bash
# NPM help
npm help

# Command help
npm help install

# View all scripts
npm run
```

## ✅ Quick Reference Card

```
START:    npm start
BUILD:    npm run build
INSTALL:  npm install
DEPLOY:   vercel
TEST:     npm test
CLEAN:    rm -rf node_modules
RESET:    npm cache clean --force
```

Save this file for quick reference! 🚀
