# Contributing Guide

Thank you for considering contributing to StackCircle! This guide will help you understand our development workflow, coding standards, and how to add new features to the application.

## Table of Contents

1. [Getting Started](#getting-started)
2. [Development Workflow](#development-workflow)
3. [Project Architecture](#project-architecture)
4. [Adding Pages](#adding-pages)
5. [Creating Components](#creating-components)
6. [Creating Custom Hooks](#creating-custom-hooks)
7. [Adding API Functions](#adding-api-functions)
8. [Adding Utilities](#adding-utilities)
9. [Creating Shimmer Components](#creating-shimmer-components)
10. [Styling Guidelines](#styling-guidelines)
11. [Mobile Responsiveness](#mobile-responsiveness)
12. [Code Quality](#code-quality)
13. [Documentation](#documentation)

## Getting Started

### Prerequisites

Before contributing, ensure you have:

- Read the [ARCHITECTURE.md](./ARCHITECTURE.md) to understand the project structure
- Completed the setup from [SETUP.md](./SETUP.md)
- Familiarized yourself with the codebase

### Fork and Clone

1. Fork the repository on GitHub
2. Clone your fork locally:
   ```bash
   git clone https://github.com/YOUR_USERNAME/ideas-indpro-ui.git
   cd ideas-indpro-ui
   ```
3. Add upstream remote:
   ```bash
   git remote add upstream https://github.com/ORIGINAL_OWNER/ideas-indpro-ui.git
   ```
4. Install dependencies:
   ```bash
   npm install
   ```

## Development Workflow

### 1. Create a Branch

```bash
# Sync with upstream
git checkout master
git pull upstream master

# Create feature branch
git checkout -b feature/your-feature-name
```

### Branch Naming Convention

- **Feature**: `feature/feature-name` (e.g., `feature/user-bookmarks`)
- **Bug Fix**: `fix/bug-description` (e.g., `fix/login-error`)
- **Enhancement**: `enhance/enhancement-name` (e.g., `enhance/search-performance`)
- **Refactor**: `refactor/refactor-description` (e.g., `refactor/post-service`)
- **Documentation**: `docs/doc-description` (e.g., `docs/api-integration`)

### 2. Make Changes

Follow the patterns described in this document when adding code.

### 3. Test Your Changes

```bash
# Run development server
npm run dev

# Test in browser
# Navigate to http://localhost:3000

# Run linter
npm run lint

# Format code
npm run format
```

### 4. Commit Changes

Use conventional commit messages:

```bash
git add .
git commit -m "feat: add user bookmarks feature"
```

**Commit Message Convention:**

- `feat:` New feature
- `fix:` Bug fix
- `enhance:` Enhancement to existing feature
- `refactor:` Code refactoring
- `style:` Styling changes
- `docs:` Documentation changes
- `chore:` Maintenance tasks

### 5. Push and Create PR

```bash
git push origin feature/your-feature-name
```

Then create a Pull Request on GitHub with:

- Clear description of changes
- Screenshots (if UI changes)
- Testing steps
- Related issue number (if applicable)

## Project Architecture

### Separation of Concerns

The project follows a strict separation of concerns:

```
┌─────────────┐
│   Page      │  ← Entry point, route definition
│  (app/)     │
└──────┬──────┘
       │
       ├─────► Custom Hook (hooks/)          ← Business logic
       │          │
       │          ├─────► API Service (lib/api/services/)
       │          │          │
       │          │          └─────► API Client (lib/api/client.ts)
       │          │
       │          └─────► Utilities (lib/utils/)
       │
       └─────► Components (components/)      ← Presentation
                  │
                  ├─────► UI Components (components/ui/)
                  └─────► Shimmer (components/shimmer/)
```

**Key Principle**: Pages use hooks, hooks use services, components only render UI.

## Adding Pages

Pages are created in the `app/` directory using Next.js App Router.

### 1. Create Page File

**Location**: `app/[route]/page.tsx`

**Example**: Creating a bookmarks page

```tsx
// app/bookmarks/page.tsx

/**
 * Bookmarks Page
 * Displays user's saved posts
 */

'use client';

import { useAuth } from '@/lib/context/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import Navbar from '@/components/layout/Navbar';
import PageHeader from '@/components/PageHeader';
import PostCard from '@/components/posts/PostCard';
import { PostsListSkeleton } from '@/components/shimmer/PostCardSkeleton';
import Empty from '@/components/Empty';
import { Bookmark } from 'lucide-react';
import { useBookmarks } from '@/hooks';

export default function BookmarksPage() {
  const router = useRouter();
  const { isAuthenticated, isLoading: authLoading } = useAuth();
  const { bookmarks, isLoading, error } = useBookmarks();

  // Redirect if not authenticated
  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, authLoading, router]);

  // Show loading while checking auth
  if (authLoading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-base-200">
      <Navbar />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <PageHeader title="My Bookmarks" subtitle="Posts you've saved for later" />

        {isLoading ? (
          <PostsListSkeleton />
        ) : error ? (
          <div className="text-error">{error}</div>
        ) : bookmarks.length === 0 ? (
          <Empty
            icon={Bookmark}
            title="No bookmarks yet"
            subtitle="Save posts to read them later"
          />
        ) : (
          <div className="space-y-4">
            {bookmarks.map((post) => (
              <PostCard key={post.id} {...post} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
```

### 2. Dynamic Routes

For dynamic routes with parameters:

**Location**: `app/user/[username]/page.tsx`

```tsx
// app/user/[username]/page.tsx

'use client';

import { useParams } from 'next/navigation';
import { useUserProfile } from '@/hooks';

export default function UserProfilePage() {
  const params = useParams();
  const username = params.username as string;
  const { profile, isLoading } = useUserProfile(username);

  // ... rest of component
}
```

### 3. Route Groups

Use route groups for shared layouts:

**Location**: `app/(protected)/dashboard/page.tsx`

```
app/
├── (auth)/            # Auth route group
│   ├── layout.tsx     # Shared layout for auth pages
│   ├── login/
│   └── register/
└── (protected)/       # Protected route group
    ├── layout.tsx     # Shared layout with auth check
    ├── dashboard/
    └── settings/
```

## Creating Components

Components are organized by responsibility in the `components/` directory.

### 1. UI Components (`components/ui/`)

Generic, reusable components used across the app.

**Example**: Creating a Badge component

```tsx
// components/ui/Badge.tsx

/**
 * Badge Component
 * Displays a small badge with text and optional icon
 */

import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils/helpers';
import { LucideIcon } from 'lucide-react';

const badgeVariants = cva(
  'inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium transition-colors',
  {
    variants: {
      variant: {
        primary: 'bg-primary/10 text-primary',
        secondary: 'bg-secondary/10 text-secondary',
        success: 'bg-success/10 text-success',
        warning: 'bg-warning/10 text-warning',
        error: 'bg-error/10 text-error',
      },
    },
    defaultVariants: {
      variant: 'primary',
    },
  }
);

interface BadgeProps extends VariantProps<typeof badgeVariants> {
  children: React.ReactNode;
  icon?: LucideIcon;
  className?: string;
}

export default function Badge({ children, icon: Icon, variant, className }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)}>
      {Icon && <Icon className="w-3 h-3" />}
      {children}
    </span>
  );
}
```

**Usage**:

```tsx
import Badge from '@/components/ui/Badge';
import { Check } from 'lucide-react';

<Badge variant="success" icon={Check}>
  Verified
</Badge>;
```

### 2. Feature Components (`components/posts/`, `components/profile/`, etc.)

Components specific to a feature or domain.

**Example**: Creating a UserCard component

```tsx
// components/profile/UserCard.tsx

/**
 * UserCard Component
 * Displays user information in a card format
 */

'use client';

import Link from 'next/link';
import { getImageUrl, getInitials } from '@/lib/utils/helpers';
import Badge from '@/components/ui/Badge';

interface UserCardProps {
  id: string;
  username: string;
  firstName?: string;
  lastName?: string;
  profileImage?: string;
  bio?: string;
  reputation: number;
  isVerified?: boolean;
}

export default function UserCard({
  id,
  username,
  firstName,
  lastName,
  profileImage,
  bio,
  reputation,
  isVerified,
}: UserCardProps) {
  const displayName = firstName && lastName ? `${firstName} ${lastName}` : username;

  return (
    <Link href={`/user/${username}`}>
      <div className="card bg-base-100 border border-base-300 rounded-xl p-4 hover:border-primary/50 transition-all duration-300 cursor-pointer">
        <div className="flex items-start gap-3">
          {/* Avatar */}
          <div className="w-12 h-12 rounded-full bg-gradient-primary flex items-center justify-center text-white font-semibold shrink-0 border border-img">
            {getImageUrl(profileImage) ? (
              <img
                src={getImageUrl(profileImage)!}
                alt={displayName}
                className="w-full h-full rounded-full object-cover"
              />
            ) : (
              <span>{getInitials(firstName, lastName, username)}</span>
            )}
          </div>

          {/* User Info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="text-base-content font-semibold truncate">{displayName}</h3>
              {isVerified && <Badge variant="primary">Verified</Badge>}
            </div>
            <p className="text-base-content/70 text-sm mb-2">@{username}</p>
            {bio && <p className="text-base-content/60 text-sm line-clamp-2 mb-2">{bio}</p>}
            <p className="text-primary text-xs font-medium">{reputation} reputation</p>
          </div>
        </div>
      </div>
    </Link>
  );
}
```

### Component Checklist

When creating a component:

- [ ] Add JSDoc comment describing the component
- [ ] Define TypeScript interface for props
- [ ] Export as default function
- [ ] Use semantic HTML elements
- [ ] Apply theme colors from globals.css
- [ ] Make it mobile-responsive
- [ ] Keep business logic out (use hooks instead)
- [ ] Add loading/error states if needed
- [ ] Test on different screen sizes

## Creating Custom Hooks

Custom hooks encapsulate all business logic. They live in the `hooks/` directory.

### Hook Structure

**Location**: `hooks/useFeatureName.ts`

```typescript
/**
 * useFeatureName Hook
 * Brief description of what the hook does
 */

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
      setError(null);
      const response = await ServiceName.getData();
      setData(response);
    } catch (err: any) {
      console.error('Failed to fetch data:', err);
      setError(err.message || 'Failed to fetch data');
    } finally {
      setIsLoading(false);
    }
  };

  const createItem = async (itemData: CreateItemData) => {
    try {
      const newItem = await ServiceName.createItem(itemData);
      setData((prev) => [newItem, ...prev]);
      return newItem;
    } catch (err: any) {
      console.error('Failed to create item:', err);
      throw err;
    }
  };

  // Return state and functions
  return {
    data,
    isLoading,
    error,
    fetchData,
    createItem,
  };
}
```

### Example: Creating useBookmarks Hook

```typescript
// hooks/useBookmarks.ts

/**
 * useBookmarks Hook
 * Manages user bookmarks state and operations
 */

import { useState, useEffect } from 'react';
import { UserService } from '@/lib/api/services/user.service';
import type { PostListItem } from '@/lib/types/post.types';

export function useBookmarks() {
  const [bookmarks, setBookmarks] = useState<PostListItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch bookmarks on mount
  useEffect(() => {
    fetchBookmarks();
  }, []);

  const fetchBookmarks = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await UserService.getBookmarks();
      setBookmarks(response);
    } catch (err: any) {
      console.error('Failed to fetch bookmarks:', err);
      setError('Failed to load bookmarks');
    } finally {
      setIsLoading(false);
    }
  };

  const addBookmark = async (postId: string) => {
    try {
      await UserService.addBookmark(postId);
      // Refresh bookmarks
      await fetchBookmarks();
    } catch (err: any) {
      console.error('Failed to add bookmark:', err);
      throw err;
    }
  };

  const removeBookmark = async (postId: string) => {
    try {
      await UserService.removeBookmark(postId);
      // Remove from local state
      setBookmarks((prev) => prev.filter((b) => b.id !== postId));
    } catch (err: any) {
      console.error('Failed to remove bookmark:', err);
      throw err;
    }
  };

  return {
    bookmarks,
    isLoading,
    error,
    addBookmark,
    removeBookmark,
    refetch: fetchBookmarks,
  };
}
```

### Export Hook

Add to `hooks/index.ts`:

```typescript
// hooks/index.ts

export { useHomeFeed } from './useHomeFeed';
export { usePostDetail } from './usePostDetail';
export { useBookmarks } from './useBookmarks'; // Add new hook
// ... other hooks
```

### Hook Checklist

- [ ] Add JSDoc comment
- [ ] Define return type interface
- [ ] Include loading and error states
- [ ] Handle errors gracefully
- [ ] Use try-catch for API calls
- [ ] Export from `hooks/index.ts`
- [ ] Add cleanup in useEffect if needed
- [ ] Type all state and parameters

## Adding API Functions

API functions are organized in services within `lib/api/services/`.

### 1. Add Endpoint

First, add the endpoint to `lib/api/endpoints.ts`:

```typescript
// lib/api/endpoints.ts

export const API_ENDPOINTS = {
  // ... existing endpoints

  BOOKMARKS: {
    BASE: '/bookmarks',
    BY_ID: (id: string) => `/bookmarks/${id}`,
    BY_USER: '/bookmarks/me',
  },

  NOTIFICATIONS: {
    BASE: '/notifications',
    BY_ID: (id: string) => `/notifications/${id}`,
    MARK_READ: (id: string) => `/notifications/${id}/read`,
    UNREAD_COUNT: '/notifications/unread-count',
  },
} as const;
```

### 2. Create or Update Service

**Location**: `lib/api/services/[feature].service.ts`

**Example**: Adding bookmark functions to user service

```typescript
// lib/api/services/user.service.ts

import apiClient from '@/lib/api/client';
import { API_ENDPOINTS } from '@/lib/api/endpoints';
import type { ApiResponse, PaginatedResponse } from '@/lib/types/common.types';
import type { User, UpdateUserData } from '@/lib/types/user.types';
import type { PostListItem } from '@/lib/types/post.types';

export const UserService = {
  /**
   * Get user bookmarks
   */
  async getBookmarks(): Promise<PostListItem[]> {
    const response = await apiClient.get<ApiResponse<PostListItem[]>>(
      API_ENDPOINTS.BOOKMARKS.BY_USER
    );

    if (response.data.success && response.data.data) {
      return response.data.data;
    }

    throw new Error(response.data.message || 'Failed to fetch bookmarks');
  },

  /**
   * Add a post to bookmarks
   */
  async addBookmark(postId: string): Promise<void> {
    const response = await apiClient.post<ApiResponse<void>>(API_ENDPOINTS.BOOKMARKS.BASE, {
      postId,
    });

    if (!response.data.success) {
      throw new Error(response.data.message || 'Failed to add bookmark');
    }
  },

  /**
   * Remove a post from bookmarks
   */
  async removeBookmark(postId: string): Promise<void> {
    const response = await apiClient.delete<ApiResponse<void>>(
      API_ENDPOINTS.BOOKMARKS.BY_ID(postId)
    );

    if (!response.data.success) {
      throw new Error(response.data.message || 'Failed to remove bookmark');
    }
  },

  // ... other user service methods
};
```

### 3. Create New Service (if needed)

If you're adding a new domain (e.g., notifications), create a new service file:

```typescript
// lib/api/services/notification.service.ts

/**
 * Notification Service
 * Handles all notification-related API calls
 */

import apiClient from '@/lib/api/client';
import { API_ENDPOINTS } from '@/lib/api/endpoints';
import type { ApiResponse, PaginatedResponse } from '@/lib/types/common.types';

interface Notification {
  id: string;
  type: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}

export const NotificationService = {
  /**
   * Get user notifications
   */
  async getNotifications(page = 1, limit = 20): Promise<PaginatedResponse<Notification>> {
    const response = await apiClient.get<
      ApiResponse<{
        notifications: Notification[];
        total: number;
        page: number;
        totalPages: number;
      }>
    >(`${API_ENDPOINTS.NOTIFICATIONS.BASE}?page=${page}&limit=${limit}`);

    if (response.data.success && response.data.data) {
      const { notifications, total, page: currentPage, totalPages } = response.data.data;

      return {
        items: notifications,
        pagination: {
          page: currentPage,
          limit,
          total,
          totalPages,
          hasNext: currentPage < totalPages,
          hasPrev: currentPage > 1,
        },
      };
    }

    throw new Error(response.data.message || 'Failed to fetch notifications');
  },

  /**
   * Mark notification as read
   */
  async markAsRead(id: string): Promise<void> {
    const response = await apiClient.patch<ApiResponse<void>>(
      API_ENDPOINTS.NOTIFICATIONS.MARK_READ(id)
    );

    if (!response.data.success) {
      throw new Error(response.data.message || 'Failed to mark as read');
    }
  },

  /**
   * Get unread notification count
   */
  async getUnreadCount(): Promise<number> {
    const response = await apiClient.get<ApiResponse<{ count: number }>>(
      API_ENDPOINTS.NOTIFICATIONS.UNREAD_COUNT
    );

    if (response.data.success && response.data.data) {
      return response.data.data.count;
    }

    throw new Error(response.data.message || 'Failed to fetch unread count');
  },
};
```

### API Service Checklist

- [ ] Add endpoint to `endpoints.ts`
- [ ] Create or update service file
- [ ] Add JSDoc comment for each function
- [ ] Type all parameters and return values
- [ ] Handle errors with try-catch
- [ ] Return typed data from responses
- [ ] Test with Postman or similar tool first

## Adding Utilities

Utility functions are helper functions used across the app. They live in `lib/utils/`.

### Categories

- **helpers.ts**: General helper functions
- **formatting.ts**: Text formatting and display utilities
- **constants.ts**: App-wide constants
- **validation.ts**: Input validation functions
- **storage.ts**: LocalStorage/SessionStorage utilities
- **schemas.ts**: Zod validation schemas

### Example: Adding a Formatting Utility

```typescript
// lib/utils/formatting.ts

/**
 * Format a large number into a shortened string (e.g., 1.2K, 3.5M)
 * @param num The number to format
 * @returns Formatted string
 */
export function formatNumber(num: number): string {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M';
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K';
  }
  return num.toString();
}

/**
 * Truncate text to a maximum length with ellipsis
 * @param text The text to truncate
 * @param maxLength Maximum length before truncation
 * @returns Truncated text
 */
export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength).trim() + '...';
}

/**
 * Format a reputation score with appropriate color class
 * @param reputation The reputation score
 * @returns Object with formatted text and color class
 */
export function formatReputation(reputation: number): {
  text: string;
  colorClass: string;
} {
  const formatted = formatNumber(reputation);

  let colorClass = 'text-base-content/70';
  if (reputation >= 10000) colorClass = 'text-primary';
  else if (reputation >= 5000) colorClass = 'text-secondary';
  else if (reputation >= 1000) colorClass = 'text-accent';

  return { text: formatted, colorClass };
}
```

### Example: Adding a Validation Schema

```typescript
// lib/utils/schemas.ts

import { z } from 'zod';

/**
 * Bookmark creation schema
 */
export const createBookmarkSchema = z.object({
  postId: z.string().min(1, 'Post ID is required'),
  collectionId: z.string().optional(),
});

export type CreateBookmarkData = z.infer<typeof createBookmarkSchema>;

/**
 * Notification preferences schema
 */
export const notificationPreferencesSchema = z.object({
  emailNotifications: z.boolean(),
  pushNotifications: z.boolean(),
  commentNotifications: z.boolean(),
  likeNotifications: z.boolean(),
  mentionNotifications: z.boolean(),
});

export type NotificationPreferences = z.infer<typeof notificationPreferencesSchema>;
```

## Creating Shimmer Components

Shimmer (skeleton) components provide loading placeholders. They live in `components/shimmer/`.

### Structure

Shimmer components should mirror the structure of the actual component.

**Example**: Creating a UserCardSkeleton

```tsx
// components/shimmer/UserCardSkeleton.tsx

/**
 * UserCardSkeleton Component
 * Loading skeleton for UserCard component
 */

'use client';

export default function UserCardSkeleton() {
  return (
    <div className="card bg-base-100 border border-base-300 rounded-xl p-4 animate-pulse">
      <div className="flex items-start gap-3">
        {/* Avatar Skeleton */}
        <div className="w-12 h-12 rounded-full bg-base-300 shrink-0"></div>

        {/* User Info Skeleton */}
        <div className="flex-1 min-w-0 space-y-2">
          {/* Name */}
          <div className="h-4 bg-base-300 rounded w-32"></div>
          {/* Username */}
          <div className="h-3 bg-base-300 rounded w-24"></div>
          {/* Bio */}
          <div className="space-y-1">
            <div className="h-3 bg-base-300 rounded w-full"></div>
            <div className="h-3 bg-base-300 rounded w-3/4"></div>
          </div>
          {/* Reputation */}
          <div className="h-3 bg-base-300 rounded w-20"></div>
        </div>
      </div>
    </div>
  );
}

/**
 * UserCardsListSkeleton
 * Shows multiple UserCard skeletons
 */
export function UserCardsListSkeleton({ count = 3 }: { count?: number }) {
  return (
    <div className="space-y-4">
      {Array.from({ length: count }).map((_, index) => (
        <UserCardSkeleton key={index} />
      ))}
    </div>
  );
}
```

### Shimmer Best Practices

- Use `animate-pulse` for loading animation
- Use `bg-base-300` for skeleton elements
- Match the exact layout of the actual component
- Consider different screen sizes (mobile/desktop)
- Export both single and list skeleton variants
- Keep heights/widths similar to actual content

## Styling Guidelines

### Theme Colors

Always use theme colors from `app/globals.css`. Never use hardcoded colors.

**CSS Variables Available:**

```css
/* Backgrounds */
bg-base-100      /* Main background */
bg-base-200      /* Secondary background */
bg-base-300      /* Tertiary background */

/* Text */
text-base-content        /* Main text */
text-base-content/60     /* Secondary text (60% opacity) */
text-base-content/70     /* 70% opacity */
text-base-content/50     /* Muted text */

/* Theme Colors */
bg-primary               /* Primary color background */
text-primary             /* Primary color text */
bg-secondary             /* Secondary color */
text-secondary           /* Secondary text */
bg-accent                /* Accent color */
text-accent              /* Accent text */

/* Borders */
border-base-300          /* Standard border */
border-img               /* Image borders */

/* Status Colors */
text-success             /* Success state */
text-warning             /* Warning state */
text-error               /* Error state */
text-info                /* Info state */

/* With Opacity */
bg-primary/10            /* 10% opacity */
bg-primary/50            /* 50% opacity */
hover:bg-primary/90      /* On hover */
```

### Example Usage

```tsx
<div className="bg-base-100 border border-base-300 rounded-lg p-4">
  <h2 className="text-base-content font-bold mb-2">Title</h2>
  <p className="text-base-content/70 mb-4">Description text</p>
  <button className="bg-primary text-white hover:bg-primary/90 px-4 py-2 rounded">Click Me</button>
</div>
```

### Gradients

For gradients, use the defined gradient utilities:

```tsx
<div className="bg-linear-to-r from-primary/50 to-secondary">Gradient background</div>
```

## Mobile Responsiveness

All components must be mobile-responsive using Tailwind breakpoints.

### Breakpoints

- **Mobile**: Default (0px+)
- **sm**: 640px+ (small tablets)
- **md**: 768px+ (tablets)
- **lg**: 1024px+ (desktops)
- **xl**: 1280px+ (large desktops)

### Common Patterns

#### 1. Responsive Layout

```tsx
{
  /* Stack on mobile, side-by-side on desktop */
}
<div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
  <div>Content 1</div>
  <div>Content 2</div>
</div>;

{
  /* 8-4 split on desktop, full width on mobile */
}
<div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
  <div className="lg:col-span-8">Main Content</div>
  <div className="lg:col-span-4">Sidebar</div>
</div>;
```

#### 2. Responsive Spacing

```tsx
{
  /* Smaller padding on mobile, larger on desktop */
}
<div className="px-4 sm:px-6 lg:px-8 py-4 sm:py-6">Content</div>;
```

#### 3. Responsive Typography

```tsx
{/* Smaller text on mobile, larger on desktop */}
<h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold">
  Heading
</h1>

<p className="text-sm sm:text-base">
  Body text
</p>
```

#### 4. Responsive Visibility

```tsx
{/* Show different content on mobile/desktop */}
<span className="hidden sm:inline">Desktop Text</span>
<span className="sm:hidden">Mobile Text</span>

{/* Hide sidebar on mobile */}
<aside className="hidden lg:block">
  Sidebar content
</aside>
```

#### 5. Responsive Buttons

```tsx
<Button className="w-full sm:w-auto gap-2">
  <Plus className="w-4 h-4 sm:w-5 sm:h-5" />
  <span className="hidden sm:inline">Create Post</span>
  <span className="sm:hidden">New</span>
</Button>
```

### Testing Responsiveness

Always test your components at these breakpoints:

- 375px (mobile)
- 768px (tablet)
- 1024px (desktop)
- 1440px (large desktop)

Use browser DevTools device mode for testing.

## Code Quality

### ESLint

Run ESLint before committing:

```bash
npm run lint
```

Fix linting errors:

```bash
npm run lint -- --fix
```

### Prettier

Format all files:

```bash
npm run format
```

### TypeScript

Ensure no TypeScript errors:

```bash
npm run build
```

### Code Review Checklist

Before submitting a PR:

- [ ] All linting errors fixed
- [ ] Code formatted with Prettier
- [ ] No TypeScript errors
- [ ] All imports organized
- [ ] No console.logs (except intentional logging)
- [ ] No unused variables or imports
- [ ] Components are properly typed
- [ ] Mobile responsiveness tested
- [ ] Theme colors used (no hardcoded colors)
- [ ] Loading states handled
- [ ] Error states handled
- [ ] Documentation updated

## Documentation

### Code Comments

Add JSDoc comments for:

- All exported functions
- Complex logic
- Custom hooks
- API services

**Example**:

```typescript
/**
 * Calculate the reading time for a post
 * @param content The post content in markdown
 * @returns Reading time in minutes
 */
export function calculateReadingTime(content: string): number {
  const wordsPerMinute = 200;
  const wordCount = content.split(/\s+/).length;
  const minutes = Math.ceil(wordCount / wordsPerMinute);
  return minutes;
}
```

### Update Documentation

When adding features:

1. Update [ARCHITECTURE.md](./ARCHITECTURE.md) if architecture changes
2. Update this guide if new patterns are introduced
3. Update [README.md](../README.md) if new features are added
4. Add examples to documentation

### Pull Request Description

Include in your PR:

- **What**: Brief description of changes
- **Why**: Reason for changes
- **How**: Implementation approach
- **Screenshots**: For UI changes
- **Testing**: How you tested the changes
- **Docs**: Link to updated documentation

## Getting Help

If you need help:

- Read the [ARCHITECTURE.md](./ARCHITECTURE.md) guide
- Check existing code for patterns
- Look at similar components/hooks
- Ask in discussions or issues
- Review previous PRs

## Thank You!

Thank you for contributing to StackCircle! Your contributions help make this project better for everyone. 🎉
