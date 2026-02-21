# CodeDiscuss Frontend Architecture

## Table of Contents
1. [Overview](#overview)
2. [Project Structure](#project-structure)
3. [Architecture Patterns](#architecture-patterns)
4. [Key Principles](#key-principles)
5. [Layer Responsibilities](#layer-responsibilities)
6. [Technology Stack](#technology-stack)
7. [Folder Structure Details](#folder-structure-details)

---

## Overview

This document defines the frontend architecture for **CodeDiscuss**, a modern technical discussion platform built with Next.js 16, React, TypeScript, and Tailwind CSS.

### Key Goals
- **Scalability**: Easy to add new features without affecting existing code
- **Maintainability**: Clear separation of concerns and predictable code organization
- **Type Safety**: Strict TypeScript usage throughout the application
- **Performance**: Optimized bundle sizes and efficient rendering
- **Developer Experience**: Intuitive structure and consistent patterns

---

## Project Structure

```
ideas-indpro-ui/
├── app/                          # Next.js App Router
│   ├── (auth)/                   # Auth route group
│   │   ├── login/
│   │   ├── register/
│   │   └── forgot-password/
│   ├── (main)/                   # Main app route group
│   │   ├── feed/
│   │   ├── posts/
│   │   ├── profile/
│   │   └── settings/
│   ├── api/                      # API routes (if needed)
│   ├── layout.tsx                # Root layout
│   ├── globals.css               # Global styles
│   └── providers.tsx             # Client-side providers
│
├── components/                   # Reusable UI components
│   ├── ui/                       # Base UI components (shadcn-style)
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Card.tsx
│   │   └── ...
│   ├── layout/                   # Layout components
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── Sidebar.tsx
│   │   └── Navigation.tsx
│   ├── features/                 # Feature-specific components
│   │   ├── posts/
│   │   │   ├── PostCard.tsx
│   │   │   ├── PostList.tsx
│   │   │   ├── PostEditor.tsx
│   │   │   └── PostFilters.tsx
│   │   ├── comments/
│   │   │   ├── CommentList.tsx
│   │   │   ├── CommentItem.tsx
│   │   │   └── CommentForm.tsx
│   │   ├── auth/
│   │   │   ├── LoginForm.tsx
│   │   │   ├── RegisterForm.tsx
│   │   │   └── OAuthButtons.tsx
│   │   └── profile/
│   │       ├── ProfileCard.tsx
│   │       ├── ProfileStats.tsx
│   │       └── FollowButton.tsx
│   └── shared/                   # Shared utility components
│       ├── LoadingSpinner.tsx
│       ├── ErrorBoundary.tsx
│       ├── Pagination.tsx
│       └── SearchBar.tsx
│
├── lib/                          # Core library code
│   ├── api/                      # API layer
│   │   ├── client.ts             # Axios instance with interceptors
│   │   ├── endpoints.ts          # API endpoint constants
│   │   └── services/             # API service modules
│   │       ├── auth.service.ts
│   │       ├── user.service.ts
│   │       ├── post.service.ts
│   │       ├── comment.service.ts
│   │       ├── reaction.service.ts
│   │       └── upload.service.ts
│   │
│   ├── context/                  # React Context
│   │   ├── AuthContext.tsx       # Authentication state
│   │   ├── ThemeContext.tsx      # Theme (dark/light mode)
│   │   └── NotificationContext.tsx
│   │
│   ├── hooks/                    # Custom React hooks
│   │   ├── useAuth.ts            # Authentication hook
│   │   ├── useTheme.ts           # Theme hook
│   │   ├── usePosts.ts           # Posts data hook
│   │   ├── useComments.ts        # Comments data hook
│   │   ├── useDebounce.ts        # Utility hooks
│   │   └── useLocalStorage.ts
│   │
│   ├── utils/                    # Utility functions
│   │   ├── validation.ts         # Input validation
│   │   ├── formatting.ts         # Date, number formatting
│   │   ├── storage.ts            # Local/session storage helpers
│   │   ├── markdown.ts           # Markdown parsing
│   │   └── constants.ts          # App constants
│   │
│   └── types/                    # TypeScript type definitions
│       ├── api.types.ts          # API request/response types
│       ├── user.types.ts         # User-related types
│       ├── post.types.ts         # Post-related types
│       ├── comment.types.ts      # Comment-related types
│       └── common.types.ts       # Common shared types
│
├── styles/                       # Style configuration
│   ├── themes/                   # Theme definitions
│   │   ├── colors.ts             # Color palette
│   │   ├── light.ts              # Light theme
│   │   └── dark.ts               # Dark theme
│   └── tailwind/                 # Tailwind extensions
│
├── public/                       # Static assets
│   ├── images/
│   ├── icons/
│   └── fonts/
│
├── docs/                         # Documentation
│   ├── ARCHITECTURE.md           # This file
│   ├── API-INTEGRATION.md        # API integration guide
│   └── COMPONENT-GUIDE.md        # Component usage guide
│
└── config/                       # Configuration files
    ├── env.ts                    # Environment variables
    └── app.config.ts             # App configuration
```

---

## Architecture Patterns

### 1. **Layered Architecture**

```
┌─────────────────────────────────────┐
│      Presentation Layer             │
│   (React Components, Pages)         │
└──────────────┬──────────────────────┘
               │
┌──────────────┴──────────────────────┐
│      Business Logic Layer           │
│   (Hooks, Context, State Mgmt)     │
└──────────────┬──────────────────────┘
               │
┌──────────────┴──────────────────────┐
│      Service Layer                  │
│   (API Services, Data Fetching)    │
└──────────────┬──────────────────────┘
               │
┌──────────────┴──────────────────────┐
│      Data Access Layer              │
│   (Axios Client, API Interceptors) │
└─────────────────────────────────────┘
```

### 2. **Component Architecture**

- **Atomic Design**: Components organized from smallest to largest
  - **Atoms**: Base UI elements (Button, Input, etc.)
  - **Molecules**: Simple component combinations
  - **Organisms**: Complex feature components
  - **Templates**: Page layouts
  - **Pages**: Actual routes

### 3. **State Management Strategy**

- **React Context**: For global state (auth, theme, notifications)
- **Server State**: React Query/SWR for API data (future consideration)
- **Local State**: useState/useReducer for component-specific state
- **URL State**: Search params for filters, pagination

---

## Key Principles

### 1. **Separation of Concerns**
- Components only handle UI rendering
- Business logic lives in hooks and services
- API calls isolated in service layer
- Type definitions separate from implementation

### 2. **Single Responsibility**
- Each file/module has one clear purpose
- Small, focused functions and components
- Avoid mixing concerns (UI + logic + data)

### 3. **DRY (Don't Repeat Yourself)**
- Reusable components in `/components`
- Shared utilities in `/lib/utils`
- Common types in `/lib/types`
- Custom hooks for repeated logic

### 4. **Type Safety**
- Strict TypeScript configuration
- No `any` types (use `unknown` if needed)
- Proper interface definitions for all data structures
- Type guards for runtime validation

### 5. **Performance Optimization**
- Code splitting by route (automatic with Next.js)
- Lazy loading for heavy components
- Memoization (React.memo, useMemo, useCallback)
- Image optimization (next/image)
- Bundle size monitoring

### 6. **Error Handling**
- Centralized API error handling in interceptors
- Error boundaries for component errors
- User-friendly error messages
- Logging for debugging

### 7. **Accessibility**
- Semantic HTML
- ARIA labels where needed
- Keyboard navigation support
- Screen reader compatibility
- Focus management

---

## Layer Responsibilities

### Presentation Layer (`/app`, `/components`)

**Responsibilities:**
- Render UI components
- Handle user interactions
- Display data from hooks/context
- Route navigation

**Should NOT:**
- Make direct API calls
- Contain business logic
- Manage complex state transformations

**Example:**
```tsx
// ✅ Good: Component uses hook for data
function PostList() {
  const { posts, loading, error } = usePosts();
  
  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage error={error} />;
  
  return (
    <div>
      {posts.map(post => <PostCard key={post.id} post={post} />)}
    </div>
  );
}

// ❌ Bad: Component makes API call directly
function PostList() {
  const [posts, setPosts] = useState([]);
  
  useEffect(() => {
    axios.get('/api/posts').then(res => setPosts(res.data));
  }, []);
  
  // ...
}
```

### Business Logic Layer (`/lib/hooks`, `/lib/context`)

**Responsibilities:**
- Manage application state
- Implement business rules
- Orchestrate service calls
- Transform data for UI

**Should NOT:**
- Contain API implementation details
- Directly manipulate DOM
- Handle HTTP requests

**Example:**
```tsx
// ✅ Good: Hook orchestrates service and state
export function usePosts(filters: PostFilters) {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const fetchPosts = async () => {
      setLoading(true);
      try {
        const data = await PostService.getPosts(filters);
        setPosts(data);
      } catch (err) {
        setError(err as Error);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, [filters]);

  return { posts, loading, error };
}
```

### Service Layer (`/lib/api/services`)

**Responsibilities:**
- Define API interfaces
- Call API endpoints
- Transform API responses to application types
- Handle service-specific logic

**Should NOT:**
- Manage React state
- Contain UI logic
- Handle authentication tokens (use interceptors)

**Example:**
```tsx
// ✅ Good: Service focuses on API communication
export const PostService = {
  async getPosts(filters: PostFilters): Promise<Post[]> {
    const response = await apiClient.get<ApiResponse<Post[]>>('/posts', {
      params: filters
    });
    return response.data.data;
  },

  async createPost(data: CreatePostData): Promise<Post> {
    const response = await apiClient.post<ApiResponse<Post>>('/posts', data);
    return response.data.data;
  }
};
```

### Data Access Layer (`/lib/api/client.ts`)

**Responsibilities:**
- Configure HTTP client (Axios)
- Add request/response interceptors
- Handle authentication tokens
- Implement retry logic
- Log requests (in development)

**Example:**
```tsx
// Request interceptor: Add auth token
apiClient.interceptors.request.use(
  (config) => {
    const token = getAuthToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  }
);

// Response interceptor: Handle errors
apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      // Handle token refresh or logout
    }
    return Promise.reject(error);
  }
);
```

---

## Technology Stack

### Core
- **Next.js 16**: React framework with App Router
- **React 19**: UI library
- **TypeScript 5**: Type safety
- **Tailwind CSS 4**: Utility-first styling

### HTTP & State
- **Axios**: HTTP client for API calls
- **React Context**: Global state management
- **js-cookie**: Cookie management for auth tokens

### Development
- **ESLint**: Code linting
- **Prettier**: Code formatting (recommended)
- **TypeScript Strict Mode**: Enhanced type checking

---

## Folder Structure Details

### `/app` - Application Routes
- Uses Next.js 16 App Router
- File-based routing
- Route groups: `(auth)`, `(main)` for logical separation
- Server Components by default, Client Components marked with 'use client'

### `/components` - React Components
- **ui/**: Base reusable components (buttons, inputs, cards)
- **layout/**: App shell components (header, footer, nav)
- **features/**: Domain-specific components organized by feature
- **shared/**: Cross-feature utility components

### `/lib` - Application Logic
- **api/**: All API-related code
- **context/**: React Context providers
- **hooks/**: Custom React hooks
- **utils/**: Pure utility functions
- **types/**: TypeScript type definitions

### `/styles` - Styling
- **themes/**: Color palette and theme configurations
- **tailwind/**: Tailwind CSS extensions and plugins

### `/docs` - Documentation
- Architecture guides
- API integration documentation
- Component usage guides
- Development guidelines

---

## Best Practices

### Component Guidelines
1. Use functional components with hooks
2. Keep components small and focused (< 200 lines)
3. Use TypeScript for all props and state
4. Export types alongside components
5. Use meaningful component names (PascalCase)

### File Naming Conventions
- Components: `PascalCase.tsx` (PostCard.tsx)
- Hooks: `camelCase.ts` (useAuth.ts)
- Services: `camelCase.service.ts` (auth.service.ts)
- Types: `camelCase.types.ts` (user.types.ts)
- Utils: `camelCase.ts` (validation.ts)

### Import Order
1. External dependencies (react, next, etc.)
2. Internal absolute imports (@/lib, @/components)
3. Relative imports (./Button, ../utils)
4. Type imports (separate from value imports)
5. Styles

```tsx
// ✅ Good import order
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

import { Button } from '@/components/ui/Button';
import { useAuth } from '@/lib/hooks/useAuth';
import { AuthService } from '@/lib/api/services/auth.service';

import type { User } from '@/lib/types/user.types';
```

### Error Handling
1. Always handle API errors in services
2. Use try-catch in async functions
3. Display user-friendly error messages
4. Log errors for debugging
5. Implement error boundaries for React errors

### Testing Strategy (Future)
1. Unit tests for utilities and services
2. Component tests for UI components
3. Integration tests for critical flows
4. E2E tests for user journeys

---

## Development Workflow

### Adding a New Feature

1. **Define Types** (`lib/types/`)
   - Create type definitions for data structures
   
2. **Create Service** (`lib/api/services/`)
   - Implement API calls for the feature
   
3. **Create Hook** (`lib/hooks/`)
   - Implement business logic and state management
   
4. **Create Components** (`components/`)
   - Build UI components using the hook
   
5. **Create Page** (`app/`)
   - Compose components into a page

### Example: Adding "Bookmarks" Feature

```bash
# 1. Types
lib/types/bookmark.types.ts

# 2. Service
lib/api/services/bookmark.service.ts

# 3. Hook
lib/hooks/useBookmarks.ts

# 4. Components
components/features/bookmarks/BookmarkButton.tsx
components/features/bookmarks/BookmarkList.tsx

# 5. Page
app/(main)/bookmarks/page.tsx
```

---

## Configuration

### Environment Variables
```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:5000/api
NEXT_PUBLIC_APP_NAME=CodeDiscuss
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### Path Aliases (tsconfig.json)
```json
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./*"]
    }
  }
}
```

---

## Performance Considerations

### Code Splitting
- Automatic route-based splitting (Next.js)
- Dynamic imports for heavy components
- Lazy load below-the-fold content

### Bundle Optimization
- Tree shaking (automatic)
- Remove unused dependencies
- Use dynamic imports for large libraries

### Rendering Strategy
- Server Components for static content
- Client Components for interactive elements
- Streaming for improved loading experience

### Caching Strategy
- API response caching (future: React Query/SWR)
- Static asset caching (Next.js automatic)
- Browser storage for user preferences

---

## Security Considerations

1. **Authentication**
   - Store tokens securely (HttpOnly cookies)
   - Implement token refresh mechanism
   - Clear tokens on logout

2. **Input Validation**
   - Validate all user inputs
   - Sanitize HTML/Markdown content
   - Prevent XSS attacks

3. **API Security**
   - Never expose sensitive data in client code
   - Use environment variables for configs
   - Implement CORS properly

4. **Content Security**
   - Implement Content Security Policy (CSP)
   - Use HTTPS in production
   - Validate file uploads

---

## Future Enhancements

1. **State Management**: Consider React Query or SWR for server state
2. **Testing**: Add Jest and React Testing Library
3. **Monitoring**: Integrate error tracking (Sentry)
4. **Analytics**: Add user analytics (GA, Mixpanel)
5. **PWA**: Progressive Web App capabilities
6. **Internationalization**: i18n support for multiple languages
7. **Code Quality**: Husky for pre-commit hooks
8. **Documentation**: Storybook for component documentation

---

## Conclusion

This architecture provides:
- ✅ Clear separation of concerns
- ✅ Scalable and maintainable codebase
- ✅ Type-safe development experience
- ✅ Performance-optimized structure
- ✅ Easy onboarding for new developers

Follow these patterns consistently for a robust and maintainable application.
