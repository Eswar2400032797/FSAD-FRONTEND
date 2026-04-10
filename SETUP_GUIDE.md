# 🔧 Installation & Setup Guide

## Prerequisites

Before starting, ensure you have:

- **Node.js** v14 or higher - [Download](https://nodejs.org/)
- **npm** v6 or higher (comes with Node.js)
- A code editor (VS Code recommended)
- A modern web browser (Chrome, Firefox, Safari, or Edge)

### Verify Installation

```bash
# Check Node.js version
node --version

# Check npm version
npm --version
```

If both commands show version numbers, you're ready to go!

---

## 📥 Installation Steps

### **1. Navigate to Project Directory**

```bash
cd student-analytics
```

### **2. Install Dependencies**

```bash
npm install
```

This will install all required packages:
- React and React DOM
- React Router for navigation
- Recharts for data visualization
- Lucide React for icons
- And other dependencies

**Installation time**: 2-5 minutes (depends on internet speed)

### **3. Verify Installation**

Check if `node_modules` folder was created:

```bash
npm list react recharts react-router-dom
```

Should show the installed versions.

---

## 🚀 Running the Application

### **Start Development Server**

```bash
npm start
```

This will:
1. Compile the React application
2. Start development server
3. Automatically open `http://localhost:5000` in your default browser
4. Enable hot-reload (auto-refresh when you save files)

### **Expected Output in Terminal**

```
Compiled successfully!

You can now view student-analytics in the browser.

   Local:            http://localhost:5000
   On Your Network:  http://192.168.x.x:5000

Note that the development build is not optimized.
To create a production build, use npm run build.
```

---

## 🔐 First Login

Once the app opens in your browser, you'll see the login page.

### **Option 1: Login as Admin (Teacher)**

1. Select **"Admin (Teacher)"** from Role dropdown
2. Enter email: `admin@school.com`
3. Click **"Login"**
4. You're now in the Admin Dashboard with full access

### **Option 2: Login as Student**

1. Select **"Student"** from Role dropdown
2. Enter one of these emails:
   - `aarav@school.com`
   - `priya@school.com`
   - `vikram@school.com`
3. Click **"Login"**
4. You're now in your Student Dashboard

---

## 📁 Project Structure After Installation

```
student-analytics/
├── node_modules/                (1000+ files - automatically created)
├── public/
│   ├── index.html
│   ├── manifest.json
│   └── robots.txt
├── src/
│   ├── components/
│   │   ├── LoginPage.js
│   │   ├── AdminDashboard.js
│   │   ├── StudentManager.js
│   │   ├── PerformanceAnalyzer.js
│   │   ├── ReportGenerator.js
│   │   └── StudentDashboard.js
│   ├── context/
│   │   └── StudentContext.js
│   ├── styles/
│   │   ├── LoginPage.css
│   │   ├── AdminDashboard.css
│   │   ├── StudentManager.css
│   │   ├── PerformanceAnalyzer.css
│   │   ├── ReportGenerator.css
│   │   └── StudentDashboard.css
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   ├── index.css
│   ├── setupTests.js
│   └── reportWebVitals.js
├── .gitignore
├── package.json              (Contains dependencies list)
├── package-lock.json        (Auto-generated lock file)
├── README.md
├── PROJECT_DOCUMENTATION.md
├── QUICK_START.md
├── PROJECT_FILES_SUMMARY.md
└── SETUP_GUIDE.md          (This file)
```

---

## ⚙️ Development Workflow

### **Making Changes**

1. Open any file in `src/` folder in your editor
2. Make your changes and save (Ctrl+S)
3. The browser will automatically refresh to show your changes
4. You'll see any errors in the browser console

### **Accessing Browser DevTools**

Press `F12` or `Ctrl+Shift+I` (Windows) / `Cmd+Option+I` (Mac) to open Developer Tools.

Useful tabs:
- **Elements**: Inspect HTML and CSS
- **Console**: View errors and logs
- **Network**: Check API calls
- **Application**: View stored data

---

## 🛠️ Common Tasks

### **Stopping the Development Server**

In the terminal where the server is running:
```bash
Press Ctrl+C
```

### **Restarting the Development Server**

```bash
npm start
```

### **Clearing Project Cache**

If you encounter persistent issues:

```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
npm start
```

**Note**: Use `rmdir /s node_modules` on Windows.

### **Installing a New Package**

If you need to add a dependency:

```bash
npm install package-name
```

Example:
```bash
npm install axios
```

### **Running Tests**

```bash
npm test
```

Will start test runner in watch mode.

### **Building for Production**

```bash
npm run build
```

Creates optimized build in `build/` folder (~50-100 MB).

---

## 🆘 Troubleshooting

### **Problem: npm install fails**

**Solution:**
```bash
# Clear npm cache
npm cache clean --force

# Try installing again
npm install
```

If still failing, check:
- Node.js version: `node --version` (should be v14+)
- npm version: `npm --version` (should be v6+)
- Internet connection
- Antivirus/firewall not blocking npm

### **Problem: Blank page after login**

**Solution:**
1. Check browser console (F12) for errors
2. Clear browser cache: Ctrl+Shift+Delete
3. Hard refresh: Ctrl+Shift+R
4. Stop and restart development server

### **Problem: "npm: command not found"**

**Solution:**
1. Re-install Node.js from https://nodejs.org/
2. Restart your terminal/command prompt
3. Verify with: `npm --version`

### **Problem: Port 3000 already in use**

**Solution:**
Use a different port:
```bash
PORT=3001 npm start
```

Or kill the process using port 3000:

**Windows:**
```bash
netstat -ano | findstr :3000
taskkill /PID [PID] /F
```

**Mac/Linux:**
```bash
lsof -i :3000
kill -9 [PID]
```

### **Problem: Charts not displaying**

**Solution:**
1. Verify Recharts installed: `npm list recharts`
2. Clear browser cache
3. Restart development server

### **Problem: Styles not loading**

**Solution:**
1. Verify CSS file imports in components
2. Clear browser cache (Ctrl+Shift+Delete)
3. Check for typos in class names
4. Hard refresh (Ctrl+Shift+R)

---

## 📋 Environment Setup Checklist

- [ ] Node.js v14+ installed
- [ ] npm v6+ installed
- [ ] Cloned/downloaded project
- [ ] Opened terminal in project directory
- [ ] Ran `npm install` successfully
- [ ] Ran `npm start` successfully
- [ ] App opened in browser
- [ ] Successfully logged in with demo account
- [ ] Can see dashboard and features

---

## 🎓 IDE Recommendations

### **VS Code (Recommended)**

1. Download from https://code.visualstudio.com/
2. Install extensions:
   - ES7+ React/Redux/React-Native snippets
   - Prettier - Code formatter
   - Tailwind CSS IntelliSense (optional)
   - Thunder Client or REST Client for API testing

**VS Code Shortcuts:**
- Ctrl+` - Open terminal
- Ctrl+B - Toggle sidebar
- Ctrl+Shift+P - Command palette
- F5 - Debug view
- Ctrl+Alt+N - New file

### **Other Options**
- WebStorm (JetBrains)
- Sublime Text
- Atom
- IntelliJ IDEA

---

## 🌐 Accessing App from Another Computer

### **From Local Network**

When you run `npm start`, you'll see:

```
On Your Network:  http://192.168.x.x:5000
```

Share this address with other computers on the same network to access the app.

---

## 📚 Useful NPM Commands Reference

| Command | Purpose |
|---------|---------|
| `npm install` | Install dependencies |
| `npm start` | Start development server |
| `npm run dev` | Start development server (alias) |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm update` | Update all packages |
| `npm outdated` | Show outdated packages |
| `npm audit` | Check for vulnerabilities |

---

## 🔒 Security Notes

- The application uses demo data only
- No real authentication system
- Never commit `node_modules` to version control
- `.gitignore` already configured
- Store sensitive data in `.env.local` (not included in repo)

---

## 📝 Creating .env File (Optional)

If you need environment variables:

1. Create file `.env.local` in project root
2. Add variables: `VITE_API_URL=http://localhost:5000`
3. Access in code: `import.meta.env.VITE_API_URL`

Example `.env.local`:
```
VITE_TITLE=Student Analytics
VITE_VERSION=1.0.0
```

---

## 📦 Package.json Explained

```json
{
  "name": "student-analytics",
  "version": "0.1.0",
  "private": true,
  "dependencies": {
    "react": "^19.2.4",           // Main React framework
    "react-dom": "^19.2.4",       // React DOM rendering
    "react-router-dom": "^6.20.0", // Routing library
    "recharts": "^2.10.3",        // Charts library
    "lucide-react": "^0.292.0"    // Icon library
  },
   "scripts": {
      "start": "vite --port 5000",    // Development server
      "dev": "vite --port 5000",      // Development server (alias)
      "build": "vite build",          // Production build
      "preview": "vite preview --port 5000" // Preview build
   }
}
```

---

## 🎯 Next Steps After Setup

1. ✅ **Explore Admin Dashboard**
   - Check overview statistics
   - Expand student cards
   - Edit marks
   - View charts

2. ✅ **Check Student Portals**
   - View your performance
   - Check recommendations
   - Monitor trends

3. ✅ **Generate Reports**
   - Try individual reports
   - Try class reports
   - Download and review

4. ✅ **Customize**
   - Change colors in `App.css`
   - Modify text and thresholds
   - Add more students

5. ✅ **Deploy**
   - Run `npm run build`
   - Deploy to hosting service

---

## 🚀 Production Deployment

### **Build for Production**
```bash
npm run build
```

### **Deploy Options**
- **Vercel**: `vercel` (automatic)
- **Netlify**: Drag and drop `build` folder
- **GitHub Pages**: Add to `package.json`: `"homepage": "https://username.github.io/repo"`
- **AWS S3**: Upload `build` folder
- **Heroku**: Connect repository

### **Build Output Size**
- Typically 200-400 KB (gzipped)
- Fast load times
- Optimized for production

---

## 📞 Getting Help

### **Resources**
- **React Docs**: https://react.dev
- **Recharts**: https://recharts.org
- **React Router**: https://reactrouter.com
- **Lucide Icons**: https://lucide.dev
- **Stack Overflow**: Tag your questions with [reactjs]
- **Communities**: Reddit r/reactjs, Discord servers

### **Common Questions**

**Q: Why is the app slow?**
A: Development build is slower. Run `npm run build` for production. Also clear browser cache.

**Q: Can I use this in production?**
A: Yes! Run `npm run build` and deploy to any hosting service.

**Q: How do I add a new feature?**
A: Create a new component, add to routing, and import in App.js.

---

## ✅ Installation Complete!

You're all set! 🎉

Your application is ready to use. Start exploring the amazing features of the Student Performance Analytics System!

**Happy coding!** 🚀

---

**Need more help?** Check PROJECT_DOCUMENTATION.md or QUICK_START.md
