# CodeDiscuss Frontend

A modern technical discussion platform built with Next.js 16, React 19, TypeScript 5, and Tailwind CSS 4.

## 🚀 Features

- **Modern Tech Stack**: Next.js 16 with App Router, React 19, TypeScript 5
- **Beautiful UI**: Tailwind CSS 4 with custom color palette
- **Dark Mode**: Full dark/light mode support with system preference detection
- **Authentication**: Complete auth system with JWT and OAuth support
- **Type-Safe**: Strict TypeScript throughout the application
- **API Integration**: Axios-based HTTP client with interceptors
- **State Management**: React Context for global state
- **Responsive Design**: Mobile-first responsive design

## 📋 Prerequisites

- Node.js 18+ 
- npm or yarn
- Backend API running (see backend docs)

## 🛠️ Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Setup environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Edit `.env.local` with your configuration:
   ```env
   NEXT_PUBLIC_API_BASE_URL=http://localhost:5000/api
   NEXT_PUBLIC_APP_NAME=CodeDiscuss
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
ideas-indpro-ui/
├── app/                      # Next.js App Router
│   ├── (auth)/              # Authentication pages
│   ├── (main)/              # Main application pages
│   ├── layout.tsx           # Root layout
│   ├── providers.tsx        # Context providers
│   └── globals.css          # Global styles
├── components/              # React components
│   ├── ui/                  # Base UI components
│   ├── features/            # Feature components
│   └── layout/              # Layout components
├── lib/                     # Core library
│   ├── api/                 # API client & services
│   ├── context/             # React contexts
│   ├── hooks/               # Custom hooks
│   ├── types/               # TypeScript types
│   └── utils/               # Utility functions
├── styles/                  # Theme & styling
│   └── themes/              # Color palette
├── config/                  # Configuration
│   └── env.ts               # Environment config
└── docs/                    # Documentation
    ├── ARCHITECTURE.md      # Architecture guide
    └── API-INTEGRATION.md   # API integration guide
```

## 🎨 Theme Configuration

The app includes a complete theme system with light and dark modes:

- **Color Palette**: Defined in `styles/themes/colors.ts`
- **CSS Variables**: In `app/globals.css`
- **Theme Context**: In `lib/context/ThemeContext.tsx`

### Using Theme

```tsx
import { useTheme } from '@/lib/context/ThemeContext';

function MyComponent() {
  const { theme, toggleTheme } = useTheme();
  
  return (
    <button onClick={toggleTheme}>
      Current theme: {theme}
    </button>
  );
}
```

## 🔐 Authentication

The app includes a complete authentication system:

- **Login/Register**: User authentication
- **JWT Tokens**: Access & refresh tokens
- **Auto Refresh**: Automatic token refresh on expiry
- **Protected Routes**: Route protection with auth context
- **OAuth**: Support for Google and GitHub (configurable)

### Using Authentication

```tsx
import { useAuth } from '@/lib/context/AuthContext';

function MyComponent() {
  const { user, login, logout, isAuthenticated } = useAuth();
  
  if (!isAuthenticated) {
    return <div>Please login</div>;
  }
  
  return <div>Hello, {user?.firstName}!</div>;
}
```

## 🌐 API Integration

The app uses Axios with interceptors for API calls:

- **Base URL**: Configured via environment variables
- **Auto Auth**: Automatic token injection
- **Token Refresh**: Automatic token refresh on 401
- **Error Handling**: Global error handling
- **Type Safe**: Full TypeScript support

### Making API Calls

```tsx
import { UserService } from '@/lib/api/services/user.service';

async function fetchUser(id: string) {
  try {
    const user = await UserService.getUserById(id);
    console.log(user);
  } catch (error) {
    console.error('Failed to fetch user:', error);
  }
}
```

## 📚 Documentation

- **[ARCHITECTURE.md](./docs/ARCHITECTURE.md)** - Complete architecture guide
- **[API-INTEGRATION.md](./docs/API-INTEGRATION.md)** - API integration guide

## 🛠️ Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🎯 Next Steps

1. **Create Authentication Pages**
   - Login page: `app/(auth)/login/page.tsx`
   - Register page: `app/(auth)/register/page.tsx`

2. **Build Main Features**
   - Posts feed
   - Post detail page
   - User profile
   - Comments system

3. **Add UI Components**
   - Button component
   - Input component
   - Card component
   - Modal component

## 🤝 Contributing

1. Create a feature branch
2. Make your changes
3. Write tests (when applicable)
4. Submit a pull request

---

Built with ❤️ using Next.js, React, and TypeScript
