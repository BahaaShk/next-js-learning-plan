# Next.js Learning Plan - Installation & Setup Notes

## First Time Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Start Development Server

```bash
npm run dev
```

The app will automatically open at http://localhost:3000

### 3. Build for Production

```bash
npm run build
```

Creates optimized build in `dist/` folder

### 3. (Optional) Set Up Version Control

The project is already initialized with Git. You can push it to GitHub:

```bash
# If you have a GitHub repo ready:
git remote add origin https://github.com/YOUR_USERNAME/next-js-learning-plan.git
git branch -M main
git push -u origin main
```

## Project Structure Explained

- **src/** - Source code (Vite standard)
  - `main.jsx` - Entry point
  - `App.jsx` - Root component
  - `components/` - React components
- **index.html** - HTML entry
- **public/** - Static assets
- **vite.config.js** - Vite config
- **.gitignore** - Git ignore rules

## Development Workflow

1. **Edit components** in `components/` or pages in `app/`
2. **Next** in `src/components/`
3. **Vite hot reload** refreshes automatically
4. **Debug** with DevTools (F12)
5. **Build** with `npm run build

## Next Steps

- Read the learning plan component (`components/NextJSPlan.jsx`)
- Follow the 10 sessions in order
- Use the interactive checkboxes to track progress
- Click each session to expand and see key topics, resources, and review challenges

## Useful Commands

```bash
npm run dev          # Start dev server (port 3000)
npm run build        # Create optimized build
npm run preview      # Preview production build
git status           # Check changes
git add .            # Stage all
git commit -m "msg"  # Commit
git push             # Push to remote
```

## Tech Stack

- **React 19** - Latest React
- **Vite** - Lightning-fast build tool
- **JavaScript/JSX** - No TypeScript overhead

## Resources

- [React Docs](https://react.dev)
- [Vite Docs](https://vitejs.dev)
- [Next.js Docs](https://nextjs.org/docs)

## Need Help?

Check the learning plan's resource links for each session. They're curated and focused on exactly what you need to learn.

Happy learning! 🚀
