# Setup Guide

This guide will help you set up the StackCircle frontend application on your local machine for development and production.

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [Installation](#installation)
3. [Environment Configuration](#environment-configuration)
4. [Available Scripts](#available-scripts)
5. [Development Workflow](#development-workflow)
6. [Building for Production](#building-for-production)
7. [Troubleshooting](#troubleshooting)

## Prerequisites

Before you begin, ensure you have the following installed on your system:

### Required

- **Node.js**: Version 18.0.0 or higher
  - Check version: `node --version`
  - Download: [https://nodejs.org/](https://nodejs.org/)

- **npm**: Version 9.0.0 or higher (comes with Node.js)
  - Check version: `npm --version`

### Recommended

- **Git**: For version control
  - Download: [https://git-scm.com/](https://git-scm.com/)

- **VS Code**: Recommended code editor
  - Download: [https://code.visualstudio.com/](https://code.visualstudio.com/)
  - Recommended extensions:
    - ESLint
    - Prettier
    - Tailwind CSS IntelliSense
    - TypeScript and JavaScript Language Features

### Backend API

The frontend requires the StackCircle backend API to be running. See the backend repository for setup instructions.

- Backend should be running on `http://localhost:8000` (default)
- Refer to backend README.md for setup: [../../../ideas-indpro/README.md](../../../ideas-indpro/README.md)

## Installation

### 1. Clone the Repository

```bash
git clone <repository-url>
cd ideas-indpro-ui
```

### 2. Install Dependencies

Install all required npm packages:

```bash
npm install
```

This will install:

- **Production dependencies**: React, Next.js, Axios, Tailwind CSS, etc.
- **Development dependencies**: TypeScript, ESLint, Prettier, etc.

### 3. Verify Installation

Check if installation was successful:

```bash
npm list --depth=0
```

You should see all dependencies listed without errors.

## Environment Configuration

### 1. Create Environment File

Create a `.env.local` file in the root directory:

```bash
# Copy from example (if available)
cp .env.example .env.local

# Or create manually
touch .env.local
```

### 2. Configure Environment Variables

Add the following variables to `.env.local`:

```env
# API Configuration
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000/api

# Application Configuration
NEXT_PUBLIC_APP_NAME=StackCircle
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Optional: For debugging
NEXT_PUBLIC_DEBUG_MODE=true
```

### Environment Variable Descriptions

| Variable                   | Description          | Default                     | Required |
| -------------------------- | -------------------- | --------------------------- | -------- |
| `NEXT_PUBLIC_API_BASE_URL` | Backend API base URL | `http://localhost:8000/api` | Yes      |
| `NEXT_PUBLIC_APP_NAME`     | Application name     | `StackCircle`               | Yes      |
| `NEXT_PUBLIC_APP_URL`      | Frontend URL         | `http://localhost:3000`     | Yes      |
| `NEXT_PUBLIC_DEBUG_MODE`   | Enable debug logging | `false`                     | No       |

> **Note**: Variables prefixed with `NEXT_PUBLIC_` are exposed to the browser. Never put sensitive secrets in these variables.

### 3. Backend Configuration

Ensure your backend API is configured to accept requests from the frontend:

**Backend CORS settings** should include:

```
CORS_ORIGIN=http://localhost:3000
```

Refer to the backend documentation for detailed CORS configuration.

## Available Scripts

The following npm scripts are defined in `package.json`:

### `npm run dev`

Starts the development server with hot reload.

```bash
npm run dev
```

- **URL**: `http://localhost:3000`
- **Hot Reload**: Changes are reflected instantly
- **Development Mode**: Error messages are verbose
- **Port**: Default is 3000 (can be changed with `PORT` env variable)

**Output**:

```
  ▲ Next.js 16.1.6
  - Local:        http://localhost:3000
  - Network:      http://192.168.1.100:3000

 ✓ Ready in 2.5s
```

### `npm run build`

Creates an optimized production build.

```bash
npm run build
```

- **Output**: `.next` directory
- **Optimizations**:
  - Minification
  - Code splitting
  - Tree shaking
  - Image optimization
- **Build Time**: ~30-60 seconds (depending on project size)

**Output**:

```
   ▲ Next.js 16.1.6

   Creating an optimized production build ...
 ✓ Compiled successfully
 ✓ Linting and checking validity of types
 ✓ Collecting page data
 ✓ Generating static pages (7/7)
 ✓ Finalizing page optimization

Route (app)                                Size     First Load JS
┌ ○ /                                      5.2 kB          95 kB
├ ○ /login                                 3.8 kB          87 kB
├ ○ /register                              4.1 kB          88 kB
└ ...
```

### `npm run start`

Starts the production server (must run `npm run build` first).

```bash
npm run build
npm run start
```

- **URL**: `http://localhost:3000`
- **Production Mode**: Optimized performance
- **No Hot Reload**: Requires rebuild for changes

**Output**:

```
  ▲ Next.js 16.1.6
  - Local:        http://localhost:3000

 ✓ Ready in 500ms
```

### `npm run lint`

Runs ESLint to check for code quality issues.

```bash
npm run lint
```

- **Checks**: TypeScript files, React files
- **Rules**: Next.js recommended + custom rules
- **Output**: Lists all linting errors and warnings

**Example Output**:

```
✔ No ESLint warnings or errors
```

### `npm run format`

Formats all code files using Prettier.

```bash
npm run format
```

- **Formats**: `.js`, `.jsx`, `.ts`, `.tsx`, `.md`, `.json`, `.css`, `.html`
- **Style**: Consistent code formatting
- **Auto-fix**: Automatically fixes formatting issues

**Output**:

```
app/page.tsx 125ms
components/ui/Button.tsx 89ms
...
```

## Development Workflow

### 1. Start Backend API

Before starting the frontend, ensure the backend is running:

```bash
# In backend directory (ideas-indpro/)
cd ../ideas-indpro
docker compose up -d
npm run prisma:migrate
npm run dev
```

Backend should be running on `http://localhost:8000`.

### 2. Start Frontend Development Server

```bash
# In frontend directory (ideas-indpro-ui/)
npm run dev
```

### 3. Open in Browser

Navigate to `http://localhost:3000` in your browser.

### 4. Make Changes

- Edit files in `app/`, `components/`, `hooks/`, etc.
- Changes are automatically reflected (hot reload)
- Check browser console for errors

### 5. Check Code Quality

Before committing changes:

```bash
# Run linter
npm run lint

# Format code
npm run format
```

### 6. Commit Changes

```bash
git add .
git commit -m "feat: add new feature"
git push
```

## Building for Production

### 1. Prepare Environment

Create a production environment file `.env.production`:

```env
NEXT_PUBLIC_API_BASE_URL=https://api.yourdomain.com/api
NEXT_PUBLIC_APP_NAME=StackCircle
NEXT_PUBLIC_APP_URL=https://yourdomain.com
```

### 2. Run Production Build

```bash
npm run build
```

This creates an optimized build in `.next/` directory.

### 3. Test Production Build Locally

```bash
npm run start
```

Test the production build at `http://localhost:3000` before deploying.

### 4. Deployment Options

#### Option A: Vercel (Recommended for Next.js)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

- Automatic deployments from Git
- Built-in CDN and edge network
- Zero configuration for Next.js

#### Option B: Docker

Create a `Dockerfile`:

```dockerfile
FROM node:18-alpine AS base

# Install dependencies
FROM base AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci

# Build application
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

# Production image
FROM base AS runner
WORKDIR /app
ENV NODE_ENV production
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
EXPOSE 3000
CMD ["node", "server.js"]
```

Build and run:

```bash
docker build -t stackcircle-ui .
docker run -p 3000:3000 stackcircle-ui
```

#### Option C: Traditional Server (Node.js)

On your server:

```bash
# Clone and install
git clone <repository-url>
cd ideas-indpro-ui
npm install

# Build
npm run build

# Start with PM2 (process manager)
npm i -g pm2
pm2 start npm --name "stackcircle-ui" -- start
pm2 save
pm2 startup
```

## Troubleshooting

### Issue: Port 3000 already in use

**Error**:

```
Error: listen EADDRINUSE: address already in use :::3000
```

**Solution**:

```bash
# Find process using port 3000
lsof -ti:3000

# Kill the process
kill -9 <PID>

# Or use a different port
PORT=3001 npm run dev
```

### Issue: API connection refused

**Error**:

```
AxiosError: connect ECONNREFUSED 127.0.0.1:8000
```

**Solution**:

1. Ensure backend is running: `http://localhost:8000`
2. Check `.env.local` has correct `NEXT_PUBLIC_API_BASE_URL`
3. Verify backend CORS settings allow `http://localhost:3000`

### Issue: Module not found

**Error**:

```
Module not found: Can't resolve '@/components/...'
```

**Solution**:

```bash
# Clean install
rm -rf node_modules package-lock.json
npm install

# Clear Next.js cache
rm -rf .next
npm run dev
```

### Issue: TypeScript errors

**Error**:

```
Type error: Property 'x' does not exist on type 'Y'
```

**Solution**:

```bash
# Rebuild TypeScript
npm run build

# Check tsconfig.json is correct
# Ensure all types are properly imported
```

### Issue: Styling not applied

**Problem**: Tailwind classes not working

**Solution**:

```bash
# Ensure Tailwind is properly configured
# Check tailwind.config.ts includes content paths

# Clear cache and rebuild
rm -rf .next
npm run dev
```

### Issue: Environment variables not loading

**Problem**: `process.env.NEXT_PUBLIC_API_BASE_URL` is undefined

**Solution**:

1. Ensure variable is prefixed with `NEXT_PUBLIC_`
2. Restart dev server after changing `.env.local`
3. Don't access env vars during build time without `NEXT_PUBLIC_` prefix

### Issue: Hot reload not working

**Problem**: Changes not reflected automatically

**Solution**:

```bash
# 1. Check if too many files are open (on macOS/Linux)
ulimit -n 4096

# 2. Try disabling Fast Refresh temporarily
# next.config.ts:
module.exports = {
  reactStrictMode: true,
  webpack: (config) => {
    config.watchOptions = {
      poll: 1000,
      aggregateTimeout: 300,
    };
    return config;
  },
};

# 3. Restart the dev server
```

### Getting Help

If you encounter issues not covered here:

1. **Check logs**: Look at browser console and terminal output
2. **Clear cache**: `rm -rf .next node_modules package-lock.json && npm install`
3. **Backend logs**: Check if backend is responding correctly
4. **Documentation**: Read [ARCHITECTURE.md](./ARCHITECTURE.md) and [CONTRIBUTING.md](./CONTRIBUTING.md)
5. **Create an issue**: Open an issue in the repository with:
   - Error message
   - Steps to reproduce
   - Environment details (OS, Node version, etc.)

## Next Steps

- Read [ARCHITECTURE.md](./ARCHITECTURE.md) to understand the project structure
- Read [CONTRIBUTING.md](./CONTRIBUTING.md) to learn how to contribute
- Explore the codebase and start building features!

## Additional Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [TypeScript Documentation](https://www.typescriptlang.org/docs)
- [Axios Documentation](https://axios-http.com/docs/intro)
