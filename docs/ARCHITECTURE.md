# Architecture Guide

This document provides a comprehensive overview of the StackCircle frontend architecture, including project structure, component organization, state management, and design patterns.

## Table of Contents

1. [Project Overview](#project-overview)
2. [Tech Stack](#tech-stack)
3. [Project Structure](#project-structure)
4. [Architecture Principles](#architecture-principles)
5. [Component Architecture](#component-architecture)
6. [Hooks Pattern](#hooks-pattern)
7. [API Integration](#api-integration)
8. [State Management](#state-management)
9. [Theming System](#theming-system)
10. [Mobile Responsiveness](#mobile-responsiveness)

## Project Overview

StackCircle is a modern technical discussion platform built with Next.js 16 (App Router), React 19, TypeScript 5, and Tailwind CSS 4. The application follows a clean architecture with clear separation of concerns, making it maintainable, scalable, and developer-friendly.

### Core Principles

- **Separation of Concerns**: Business logic separated from UI components
- **Type Safety**: Full TypeScript coverage
- **Reusability**: Modular components and custom hooks
- **Performance**: Optimized rendering and lazy loading
- **Developer Experience**: Clean code structure with intuitive patterns

## Tech Stack

### Core Technologies
- **Next.js 16**: React framework with App Router
- **React 19**: UI library with latest features
- **TypeScript 5**: Type-safe JavaScript
- **Tailwind CSS 4**: Utility-first CSS framework

### Key Libraries
- **axios**: HTTP client with interceptors
- **date-fns**: Date formatting and manipulation
- **lucide-react**: Icon library
- **@uiw/react-md-editor**: Markdown editor
- **react-markdown**: Markdown renderer
- **zod**: Schema validation
- **js-cookie**: Cookie management
- **clsx & tailwind-merge**: Conditional class merging

### Development Tools
- **ESLint**: Code linting
- **Prettier**: Code formatting
- **TypeScript**: Static type checking

## Project Structure

```
ideas-indpro-ui/
├── app/                          # Next.js App Router (Pages & Layouts)
│   ├── (auth)/                  # Auth route group (shared layout)
│   │   ├── login/page.tsx       # Login page
│   │   └── register/page.tsx    # Register page
│   ├── create-post/             # Create post page
│   ├── edit-post/[id]/          # Dynamic edit page
│   ├── my-posts/                # User's posts page
│   ├── post/[id]/               # Dynamic post detail page
│   ├── profile/                 # User profile page
│   ├── layout.tsx               # Root layout (metadata, fonts)
│   ├── page.tsx                 # Home page
│   ├── providers.tsx            # Context providers wrapper
│   ├── globals.css              # Global styles & theme
│   └── editor.css               # Markdown editor styles
│
├── components/                   # React Components
│   ├── ui/                      # Base UI components (reusable)
│   │   ├── Button.tsx           # Button component
│   │   ├── Input.tsx            # Input component
│   │   ├── Chip.tsx             # Chip/Tag component
│   │   └── ConfirmationModal.tsx # Modal component
│   ├── layout/                  # Layout components
│   │   └── Navbar.tsx           # Navigation bar
│   ├── auth/                    # Authentication components
│   │   ├── LoginForm.tsx        # Login form
│   │   └── RegisterForm.tsx     # Register form
│   ├── posts/                   # Post-related components
│   │   ├── PostCard.tsx         # Post list item
│   │   ├── PostDetails.tsx      # Post detail view
│   │   ├── PostDropdown.tsx     # Post actions menu
│   │   ├── Comment.tsx          # Comment component
│   │   ├── CommentDropdown.tsx  # Comment actions menu
│   │   └── CommentsSection.tsx  # Comments list
│   ├── profile/                 # Profile components
│   │   ├── ProfileCard.tsx      # Profile header
│   │   ├── ProfileEdit.tsx      # Profile edit form
│   │   ├── AccountSettings.tsx  # Account settings
│   │   └── ProfileStats.tsx     # User statistics
│   ├── home/                    # Home page components
│   │   └── SortFilter.tsx       # Sort and filter UI
│   ├── shimmer/                 # Loading skeletons
│   │   ├── PostCardSkeleton.tsx
│   │   ├── CommentSkeleton.tsx
│   │   └── ProfileCardSkeleton.tsx
│   ├── Empty.tsx                # Empty state component
│   ├── HeroBanner.tsx           # Hero banner
│   ├── PageHeader.tsx           # Page header
│   └── TopPosts.tsx             # Top posts sidebar
│
├── hooks/                        # Custom React Hooks
│   ├── index.ts                 # Hook exports
│   ├── useHomeFeed.ts           # Home feed logic
│   ├── usePostDetail.ts         # Post detail logic
│   ├── useManagePost.ts         # Post CRUD operations
│   ├── useManageComment.ts      # Comment CRUD operations
│   ├── useLogin.ts              # Login logic
│   ├── useRegister.ts           # Registration logic
│   ├── useProfile.ts            # Profile logic
│   ├── useMyPosts.ts            # User posts logic
│   └── useNotifications.ts      # Notifications logic with smart polling
│
├── lib/                          # Core Library
│   ├── api/                     # API Layer
│   │   ├── client.ts            # Axios instance with interceptors
│   │   ├── endpoints.ts         # API endpoint definitions
│   │   └── services/            # API service modules
│   │       ├── auth.service.ts  # Authentication API
│   │       ├── post.service.ts  # Posts API
│   │       ├── comment.service.ts # Comments API
│   │       ├── user.service.ts  # Users API
│   │       ├── upload.service.ts # File uploads API
│   │       └── notification.service.ts # Notifications API
│   ├── context/                 # React Context Providers
│   │   ├── AuthContext.tsx      # Authentication state
│   │   ├── ThemeContext.tsx     # Theme state (dark/light)
│   │   ├── TourContext.tsx      # Guided tour state
│   │   └── NotificationContext.tsx # WebSocket notifications
│   ├── hooks/                   # Utility Hooks
│   │   ├── useDebounce.ts       # Debounce hook
│   │   └── useLocalStorage.ts   # LocalStorage hook
│   ├── types/                   # TypeScript Type Definitions
│   │   ├── common.types.ts      # Common types (ApiResponse, Pagination, etc.)
│   │   ├── post.types.ts        # Post-related types
│   │   ├── user.types.ts        # User-related types
│   │   └── notification.types.ts # Notification-related types
│   ├── utils/                   # Utility Functions
│   │   ├── constants.ts         # App constants
│   │   ├── formatting.ts        # Text formatting utils
│   │   ├── helpers.ts           # General helper functions
│   │   ├── schemas.ts           # Zod validation schemas
│   │   ├── storage.ts           # Storage utilities
│   │   └── validation.ts        # Validation utilities
│   └── constants/               # Constants
│       └── mdEditor.ts          # Markdown editor config
│
├── config/                       # Configuration Files
│   └── env.ts                   # Environment config
│
├── docs/                         # Documentation
│   ├── ARCHITECTURE.md          # This file
│   ├── SETUP.md                 # Setup instructions
│   └── CONTRIBUTING.md          # Contribution guide
│
├── public/                       # Static Assets
│
├── next.config.ts               # Next.js configuration
├── tailwind.config.ts           # Tailwind CSS configuration
├── tsconfig.json                # TypeScript configuration
├── eslint.config.mjs            # ESLint configuration
├── postcss.config.mjs           # PostCSS configuration
└── package.json                 # Dependencies & scripts
```

## Architecture Principles

### 1. Separation of Concerns

The application strictly separates:
- **Presentation** (Components): UI rendering only
- **Business Logic** (Hooks): Data fetching, state management, transformations
- **Data Layer** (Services): API communication
- **Utilities** (Utils): Reusable helper functions

### 2. Component Organization

Components are organized by feature and responsibility:
- **ui/**: Generic, reusable UI components
- **layout/**: Layout structure components
- **[feature]/**: Feature-specific components (posts, profile, auth)
- **shimmer/**: Loading skeleton components

### 3. Type Safety

Every data structure is typed:
- API responses have defined interfaces
- Props are strictly typed
- No use of `any` type
- Zod schemas for runtime validation

### 4. Mobile-First Design

All components are built with mobile responsiveness:
- Tailwind breakpoints: `sm:`, `md:`, `lg:`, `xl:`
- Flexible layouts using flexbox/grid
- Touch-friendly UI elements
- Responsive typography

## Component Architecture

### Component Structure Pattern

Every component follows this structure:

```tsx
/**
 * Component Name
 * Brief description of what the component does
 */

'use client'; // Only for client components

import React from 'react';
// Other imports...

interface ComponentProps {
  // Typed props
}

export default function ComponentName({
  prop1,
  prop2,
}: ComponentProps) {
  // Component logic (minimal)
  
  return (
    // JSX with mobile-responsive classes
    <div className="base-classes sm:responsive-classes lg:desktop-classes">
      {/* Content */}
    </div>
  );
}
```

### Component Types

#### 1. Page Components (`app/*/page.tsx`)

Page components are the entry point for routes. They:
- Import and use custom hooks for logic
- Compose UI from smaller components
- Handle routing and navigation
- Are **client components** (`'use client'`)

**Example: Home Page**

```tsx
'use client';

import { useHomeFeed } from '@/hooks';
import PostCard from '@/components/posts/PostCard';
import { PostsListSkeleton } from '@/components/shimmer/PostCardSkeleton';

export default function HomePage() {
  // Use custom hook for all logic
  const { posts, isLoading, handleLoadMore } = useHomeFeed();

  // Pure presentation
  return (
    <div className="min-h-screen bg-base-200">
      {isLoading ? (
        <PostsListSkeleton />
      ) : (
        posts.map((post) => <PostCard key={post.id} {...post} />)
      )}
    </div>
  );
}
```

#### 2. Feature Components (`components/posts/`, etc.)

Feature components are specific to a domain. They:
- Receive data via props (no direct API calls)
- Handle user interactions via callbacks
- Are purely presentational
- Can be client or server components

**Example: PostCard Component**

```tsx
'use client';

interface PostCardProps {
  id: string;
  title: string;
  content: string;
  // ... other props
}

export default function PostCard({ id, title, content }: PostCardProps) {
  // Only UI logic
  const truncatedContent = content.substring(0, 150);
  
  return (
    <div className="card bg-base-100 p-4">
      <h2>{title}</h2>
      <p>{truncatedContent}</p>
    </div>
  );
}
```

#### 3. UI Components (`components/ui/`)

Generic, reusable components. They:
- Are highly reusable across features
- Accept flexible props/variants
- Have no business logic
- Use class-variance-authority for variants

**Example: Button Component**

```tsx
import { cva, type VariantProps } from 'class-variance-authority';

const buttonVariants = cva(
  'btn rounded-lg font-medium transition-all',
  {
    variants: {
      variant: {
        primary: 'bg-primary text-white hover:bg-primary/90',
        secondary: 'bg-secondary text-white hover:bg-secondary/90',
      },
      size: {
        sm: 'px-3 py-1.5 text-sm',
        md: 'px-4 py-2 text-base',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  }
);

export default function Button({ variant, size, ...props }: ButtonProps) {
  return <button className={buttonVariants({ variant, size })} {...props} />;
}
```

#### 4. Shimmer Components (`components/shimmer/`)

Loading skeleton components. They:
- Mirror the structure of the actual component
- Use `animate-pulse` for loading effect
- Use theme colors for consistency

**Example: PostCardSkeleton**

```tsx
export default function PostCardSkeleton() {
  return (
    <div className="card bg-base-100 border border-base-300 p-4 animate-pulse">
      <div className="h-4 bg-base-300 rounded w-3/4 mb-2"></div>
      <div className="h-3 bg-base-300 rounded w-full mb-1"></div>
      <div className="h-3 bg-base-300 rounded w-5/6"></div>
    </div>
  );
}
```

## Hooks Pattern

Custom hooks encapsulate all business logic, keeping components clean.

### Hook Structure

```tsx
import { useState, useEffect } from 'react';
import { ServiceName } from '@/lib/api/services/service.service';
import type { DataType } from '@/lib/types/types';

export function useFeatureName() {
  // State
  const [data, setData] = useState<DataType[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Effects
  useEffect(() => {
    fetchData();
  }, []);

  // Functions
  const fetchData = async () => {
    try {
      setIsLoading(true);
      const response = await ServiceName.getData();
      setData(response);
    } catch (err) {
      setError('Failed to fetch data');
    } finally {
      setIsLoading(false);
    }
  };

  // Return state and functions
  return {
    data,
    isLoading,
    error,
    fetchData,
  };
}
```

### Hook Categories

#### 1. Feature Hooks (`hooks/`)

Handle feature-specific logic:
- **useHomeFeed**: Home page logic (posts, sorting, pagination)
- **usePostDetail**: Post detail logic (fetch post, comments)
- **useManagePost**: Post CRUD operations (create, edit, delete)
- **useProfile**: User profile logic

**Example: useHomeFeed**

```tsx
export function useHomeFeed() {
  const [posts, setPosts] = useState<PostCardData[]>([]);
  const [sortBy, setSortBy] = useState<PostSortBy>('for-you');
  const [currentPage, setCurrentPage] = useState(1);

  // Fetch posts with filters
  useEffect(() => {
    const fetchPosts = async () => {
      const response = await PostService.getPosts({
        page: currentPage,
        sort: sortBy,
      });
      setPosts(response.items);
    };
    fetchPosts();
  }, [currentPage, sortBy]);

  // Handlers
  const handleLoadMore = () => setCurrentPage(prev => prev + 1);
  const handleSortChange = (sort: PostSortBy) => {
    setSortBy(sort);
    setCurrentPage(1);
  };

  return {
    posts,
    sortBy,
    currentPage,
    handleLoadMore,
    handleSortChange,
  };
}
```

#### 2. Utility Hooks (`lib/hooks/`)

Generic, reusable hooks:
- **useDebounce**: Debounce value changes
- **useLocalStorage**: Sync state with localStorage

## API Integration

### Architecture

The API layer is structured in three tiers:

1. **Client** (`lib/api/client.ts`): Axios instance with interceptors
2. **Endpoints** (`lib/api/endpoints.ts`): Centralized endpoint definitions
3. **Services** (`lib/api/services/`): Typed API functions

### API Client

The API client handles:
- Authentication token injection
- Request/response interceptors
- Error handling
- Token refresh on 401
- Type-safe responses

```tsx
// lib/api/client.ts
const apiClient = axios.create({
  baseURL: API_CONFIG.BASE_URL,
  timeout: API_CONFIG.TIMEOUT,
  withCredentials: true,
});

// Request interceptor - Add auth token
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor - Handle errors
apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      clearAuthData();
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);
```

### Endpoint Definitions

All API endpoints are defined in one place:

```tsx
// lib/api/endpoints.ts
export const API_ENDPOINTS = {
  POSTS: {
    BASE: '/posts',
    BY_ID: (id: string) => `/posts/${id}`,
    MY_POSTS: '/posts/my-posts',
    TOP_LIKED: '/posts/top-liked',
  },
  USERS: {
    BASE: '/users',
    BY_ID: (id: string) => `/users/${id}`,
  },
  // ...
};
```

### Service Layer

Services provide typed API functions:

```tsx
// lib/api/services/post.service.ts
export const PostService = {
  async getPosts(filters?: PostFilters): Promise<PaginatedResponse<PostListItem>> {
    const params = new URLSearchParams();
    if (filters?.page) params.append('page', filters.page.toString());
    if (filters?.sort) params.append('sort', filters.sort);
    
    const response = await apiClient.get<ApiResponse<{ posts: PostListItem[] }>>(
      `${API_ENDPOINTS.POSTS.BASE}?${params.toString()}`
    );
    
    return response.data.data;
  },
  
  async getPostById(id: string): Promise<Post> {
    const response = await apiClient.get(API_ENDPOINTS.POSTS.BY_ID(id));
    return response.data.data;
  },
};
```

### Usage in Hooks

Services are imported and used in custom hooks:

```tsx
import { PostService } from '@/lib/api/services/post.service';

export function useHomeFeed() {
  const fetchPosts = async () => {
    const response = await PostService.getPosts({ page: 1, sort: 'newest' });
    setPosts(response.items);
  };
}
```

## State Management

### 1. React Context

Global state is managed with React Context:

- **AuthContext**: User authentication state
- **ThemeContext**: Dark/light theme state
- **TourContext**: Guided tour state management
- **NotificationContext**: WebSocket connection and real-time notifications

**Example: AuthContext Usage**

```tsx
import { useAuth } from '@/lib/context/AuthContext';

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  
  return (
    <nav>
      {isAuthenticated ? (
        <>
          <span>Welcome, {user?.firstName}</span>
          <button onClick={logout}>Logout</button>
        </>
      ) : (
        <Link href="/login">Login</Link>
      )}
    </nav>
  );
}
```

### 2. Local Component State

Component-specific state uses `useState`:

```tsx
const [isOpen, setIsOpen] = useState(false);
const [formData, setFormData] = useState({ title: '', content: '' });
```

### 3. Server State (API Data)

API data is managed in custom hooks:

```tsx
const { posts, isLoading, error } = useHomeFeed();
```

## Theming System

### Color Variables

All colors are defined as CSS custom properties in `app/globals.css`:

```css
:root {
  /* Colors - RGB values for opacity support */
  --primary: 82 63 158;         /* #523f9e - purple */
  --secondary: 116 101 177;     /* #7465b1 - light purple */
  --accent: 151 139 196;        /* #978bc4 - lightest purple */
  
  --bg-base: 255 255 255;       /* white */
  --bg-secondary: 250 249 253;  /* light purple tint */
  --text-base: 31 25 62;        /* dark purple */
  
  --border: 235 232 245;        /* light gray */
}

:root[data-theme="dark"] {
  --primary: 151 139 196;
  --bg-base: 20 15 35;          /* dark purple-gray */
  --text-base: 245 243 250;     /* light */
}
```

### Using Theme Colors

Use utility classes in components:

```tsx
<div className="bg-base-100 text-base-content border-base-300">
  <button className="bg-primary text-white hover:bg-primary/90">
    Click Me
  </button>
</div>
```

### Color Classes

- **Background**: `bg-base-100`, `bg-base-200`, `bg-base-300`
- **Text**: `text-base-content`, `text-base-content/60`, `text-primary`
- **Border**: `border-base-300`
- **Theme Colors**: `bg-primary`, `text-secondary`, `bg-accent`
- **Opacity**: Use `/` for opacity: `bg-primary/50`, `text-base-content/70`

### Theme Toggle

```tsx
import { useTheme } from '@/lib/context/ThemeContext';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  
  return (
    <button onClick={toggleTheme}>
      {theme === 'dark' ? '🌙' : '☀️'}
    </button>
  );
}
```

## Mobile Responsiveness

### Tailwind Breakpoints

- **Default** (0px+): Mobile-first base styles
- **sm** (640px+): Small tablets
- **md** (768px+): Tablets
- **lg** (1024px+): Desktops
- **xl** (1280px+): Large desktops

### Responsive Patterns

#### 1. Responsive Layout

```tsx
<div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
  <div className="lg:col-span-8">Main Content</div>
  <div className="lg:col-span-4">Sidebar</div>
</div>
```

#### 2. Responsive Spacing

```tsx
<div className="px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
  Content with responsive padding
</div>
```

#### 3. Responsive Typography

```tsx
<h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold">
  Responsive Heading
</h1>
```

#### 4. Responsive Visibility

```tsx
<span className="hidden sm:inline">Desktop Text</span>
<span className="sm:hidden">Mobile Text</span>
```

#### 5. Responsive Buttons

```tsx
<Button className="gap-2">
  <Plus className="w-5 h-5" />
  <span className="hidden sm:inline">Create Post</span>
  <span className="sm:hidden">New</span>
</Button>
```

### Mobile Best Practices

1. **Touch Targets**: Minimum 44x44px for buttons
2. **Readable Text**: Minimum 16px font size
3. **Spacing**: Adequate padding for touch
4. **Navigation**: Hamburger menu on mobile
5. **Forms**: Stack fields vertically on mobile
6. **Images**: Responsive with max-width

## Data Flow

```
User Action
    ↓
Component Event Handler
    ↓
Custom Hook Function
    ↓
API Service Call
    ↓
Axios Client (with interceptors)
    ↓
Backend API
    ↓
Response
    ↓
Hook Updates State
    ↓
Component Re-renders
```

## File Naming Conventions

- **Components**: PascalCase (e.g., `PostCard.tsx`, `Button.tsx`)
- **Hooks**: camelCase with `use` prefix (e.g., `useHomeFeed.ts`)
- **Services**: camelCase with `.service` suffix (e.g., `post.service.ts`)
- **Types**: camelCase with `.types` suffix (e.g., `post.types.ts`)
- **Utils**: camelCase (e.g., `helpers.ts`, `formatting.ts`)
- **Config**: camelCase (e.g., `env.ts`)

## Best Practices

### 1. Component Design

- Keep components small and focused
- Extract reusable logic into hooks
- Use composition over inheritance
- Type all props and state

### 2. State Management

- Lift state up when shared
- Keep state as local as possible
- Use Context for truly global state
- Avoid prop drilling

### 3. Performance

- Use React.memo for expensive components
- Debounce search inputs
- Lazy load images
- Paginate large lists

### 4. Code Quality

- Write self-documenting code
- Add JSDoc comments for complex functions
- Use descriptive variable names
- Keep functions pure when possible

### 5. Error Handling

- Always handle API errors
- Show user-friendly error messages
- Log errors for debugging
- Provide fallback UI

## Real-time Notifications

The application implements a hybrid notification system combining WebSocket and smart polling:

### WebSocket (Primary)
- **Socket.IO** integration for real-time notifications
- Automatic reconnection with max 3 attempts
- Event-based notification delivery
- Connection status indicator in UI
- Can be disabled via environment variable

### Smart Polling (Fallback)
- Activates when WebSocket is disabled or disconnected
- Polls unread count every 3 minutes (configurable)
- **Page Visibility API** integration:
  - Pauses polling when tab is hidden
  - Resumes and refetches when tab becomes visible
- Zero overhead when WebSocket is active

### Configuration
```typescript
// config/env.ts
SOCKET_CONFIG: {
  ENABLED: true,
  RECONNECTION_ATTEMPTS: 3,
  TIMEOUT: 10000,
}

NOTIFICATION_POLLING_CONFIG: {
  ENABLED: true,
  INTERVAL: 3 * 60 * 1000, // 3 minutes
  PAUSE_WHEN_HIDDEN: true,
  REFETCH_ON_VISIBLE: true,
}
```

### Notification Flow
```
User Login
    ↓
NotificationContext initializes
    ↓
WebSocket connects (if enabled)
    ↓
Fetch unread count
    ↓
[If WebSocket OFF]
    ↓
Smart polling activates
    ↓
Poll every 3 min (pause when tab hidden)
```

## Conclusion

This architecture promotes:
- **Maintainability**: Clear structure and separation of concerns
- **Scalability**: Easy to add new features
- **Type Safety**: Compile-time error checking
- **Developer Experience**: Intuitive patterns and conventions
- **Performance**: Optimized rendering and data fetching
- **Real-time Updates**: WebSocket with smart polling fallback
- **Accessibility**: Mobile-responsive and keyboard-friendly

For setup instructions, see [SETUP.md](./SETUP.md).  
For contribution guidelines, see [CONTRIBUTING.md](./CONTRIBUTING.md).
