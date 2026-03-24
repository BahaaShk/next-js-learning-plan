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

The app will be available at `http://localhost:3000`

### 3. (Optional) Set Up Version Control

The project is already initialized with Git. You can push it to GitHub:

```bash
# If you have a GitHub repo ready:
git remote add origin https://github.com/YOUR_USERNAME/next-js-learning-plan.git
git branch -M main
git push -u origin main
```

## Project Structure Explained

- **app/** - App Router directory (pages, layouts, API routes)
  - `page.tsx` - Home page
  - `layout.tsx` - Root layout (shared UI wrapper)
- **components/** - Reusable React components
  - `NextJSPlan.jsx` - Main learning plan interactive component
- **public/** - Static files (images, icons, etc.)
- **package.json** - Project dependencies and scripts
- **.env.local** - Local environment variables (not in Git)
- **.gitignore** - Files Git should ignore

## Development Workflow

1. **Edit components** in `components/` or pages in `app/`
2. **Next.js hot reload** automatically refreshes as you save
3. **Open DevTools** (F12) to debug and test
4. **Build for production**: `npm run build` then `npm start`

## Next Steps

- Read the learning plan component (`components/NextJSPlan.jsx`)
- Follow the 10 sessions in order
- Use the interactive checkboxes to track progress
- Click each session to expand and see key topics, resources, and review challenges

## Useful Commands

```bash
# Development
npm run dev          # Start dev server on port 3000

# Production
npm run build        # Create optimized build
npm start            # Start production server

# Linting (if configured)
npm run lint         # Check code quality

# Git
git status           # Check changed files
git add .            # Stage all changes
git commit -m "msg"  # Create a commit
git push             # Push to remote
```

## Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

## Need Help?

Check the learning plan's resource links for each session. They're curated and focused on exactly what you need to learn.

Happy learning! 🚀
