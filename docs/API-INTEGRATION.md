/**
 * API Integration Guide
 * 
 * Guide for integrating backend API endpoints into the frontend application
 */

# API Integration Guide

## Table of Contents
1. [Setup](#setup)
2. [Authentication Flow](#authentication-flow)
3. [Making API Calls](#making-api-calls)
4. [Error Handling](#error-handling)
5. [Examples](#examples)

---

## Setup

The API client is already configured with:
- Base URL from environment variables
- Automatic token injection via interceptors
- Token refresh on 401 errors
- Request/response logging in development

### Environment Configuration

Create a `.env.local` file:

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:5000/api
NEXT_PUBLIC_APP_NAME=CodeDiscuss
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

---

## Authentication Flow

### 1. User Registration

```tsx
'use client';

import { useState } from 'react';
import { useAuth } from '@/lib/context/AuthContext';
import type { RegisterData } from '@/lib/types/user.types';

export function RegisterForm() {
  const { register, error, status } = useAuth();
  const [formData, setFormData] = useState<RegisterData>({
    email: '',
    username: '',
    password: '',
    firstName: '',
    lastName: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      await register(formData);
      // Redirect to dashboard or show success message
      window.location.href = '/dashboard';
    } catch (err) {
      // Error is automatically set in context
      console.error('Registration failed:', err);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {error && <div className="error">{error}</div>}
      
      <input
        type="email"
        value={formData.email}
        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
        placeholder="Email"
        required
      />
      
      <input
        type="text"
        value={formData.username}
        onChange={(e) => setFormData({ ...formData, username: e.target.value })}
        placeholder="Username"
        required
      />
      
      <input
        type="password"
        value={formData.password}
        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
        placeholder="Password"
        required
      />
      
      <input
        type="text"
        value={formData.firstName}
        onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
        placeholder="First Name"
        required
      />
      
      <input
        type="text"
        value={formData.lastName}
        onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
        placeholder="Last Name"
        required
      />
      
      <button type="submit" disabled={status === 'loading'}>
        {status === 'loading' ? 'Creating account...' : 'Register'}
      </button>
    </form>
  );
}
```

### 2. User Login

```tsx
'use client';

import { useState } from 'react';
import { useAuth } from '@/lib/context/AuthContext';
import type { LoginCredentials } from '@/lib/types/user.types';

export function LoginForm() {
  const { login, error, status } = useAuth();
  const [credentials, setCredentials] = useState<LoginCredentials>({
    emailOrUsername: '',
    password: '',
    rememberMe: false,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      await login(credentials);
      window.location.href = '/dashboard';
    } catch (err) {
      console.error('Login failed:', err);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {error && <div className="error">{error}</div>}
      
      <input
        type="text"
        value={credentials.emailOrUsername}
        onChange={(e) => setCredentials({ ...credentials, emailOrUsername: e.target.value })}
        placeholder="Email or Username"
        required
      />
      
      <input
        type="password"
        value={credentials.password}
        onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
        placeholder="Password"
        required
      />
      
      <label>
        <input
          type="checkbox"
          checked={credentials.rememberMe}
          onChange={(e) => setCredentials({ ...credentials, rememberMe: e.target.checked })}
        />
        Remember me
      </label>
      
      <button type="submit" disabled={status === 'loading'}>
        {status === 'loading' ? 'Logging in...' : 'Login'}
      </button>
    </form>
  );
}
```

### 3. Logout

```tsx
'use client';

import { useAuth } from '@/lib/context/AuthContext';

export function LogoutButton() {
  const { logout, status } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
      window.location.href = '/login';
    } catch (err) {
      console.error('Logout failed:', err);
    }
  };

  return (
    <button onClick={handleLogout} disabled={status === 'loading'}>
      {status === 'loading' ? 'Logging out...' : 'Logout'}
    </button>
  );
}
```

### 4. Protected Routes

```tsx
'use client';

import { useAuth } from '@/lib/context/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, isLoading, router]);

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (!isAuthenticated) {
    return null;
  }

  return <>{children}</>;
}
```

---

## Making API Calls

### Creating a New Service

Example: User Service

```typescript
// lib/api/services/user.service.ts
import apiClient from '@/lib/api/client';
import { API_ENDPOINTS } from '@/lib/api/endpoints';
import type { ApiResponse, PaginatedResponse } from '@/lib/types/common.types';
import type { User, UpdateUserData, UserStats } from '@/lib/types/user.types';

export const UserService = {
  /**
   * Get all users with pagination
   */
  async getUsers(params: { page?: number; limit?: number; search?: string }): Promise<PaginatedResponse<User>> {
    const response = await apiClient.get<PaginatedResponse<User>>(
      API_ENDPOINTS.USERS.BASE,
      { params }
    );
    return response.data;
  },

  /**
   * Get user by ID
   */
  async getUserById(id: string): Promise<User> {
    const response = await apiClient.get<ApiResponse<User>>(
      API_ENDPOINTS.USERS.BY_ID(id)
    );
    
    if (response.data.success && response.data.data) {
      return response.data.data;
    }
    
    throw new Error(response.data.message || 'Failed to fetch user');
  },

  /**
   * Update user profile
   */
  async updateUser(id: string, data: UpdateUserData): Promise<User> {
    const response = await apiClient.put<ApiResponse<User>>(
      API_ENDPOINTS.USERS.BY_ID(id),
      data
    );
    
    if (response.data.success && response.data.data) {
      return response.data.data;
    }
    
    throw new Error(response.data.message || 'Failed to update user');
  },

  /**
   * Upload profile image
   */
  async uploadProfileImage(id: string, file: File): Promise<string> {
    const formData = new FormData();
    formData.append('file', file);

    const response = await apiClient.post<ApiResponse<{ url: string }>>(
      API_ENDPOINTS.USERS.PROFILE_IMAGE(id),
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    );

    if (response.data.success && response.data.data) {
      return response.data.data.url;
    }

    throw new Error(response.data.message || 'Failed to upload image');
  },

  /**
   * Get user statistics
   */
  async getUserStats(id: string): Promise<UserStats> {
    const response = await apiClient.get<ApiResponse<UserStats>>(
      API_ENDPOINTS.USERS.STATS(id)
    );

    if (response.data.success && response.data.data) {
      return response.data.data;
    }

    throw new Error(response.data.message || 'Failed to fetch user stats');
  },
};
```

### Using Services in Components

```tsx
'use client';

import { useState, useEffect } from 'react';
import { UserService } from '@/lib/api/services/user.service';
import type { User } from '@/lib/types/user.types';

export function UserProfile({ userId }: { userId: string }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        setLoading(true);
        const data = await UserService.getUserById(userId);
        setUser(data);
      } catch (err: any) {
        setError(err.message || 'Failed to load user');
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [userId]);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  if (!user) return <div>User not found</div>;

  return (
    <div>
      <h1>{user.firstName} {user.lastName}</h1>
      <p>@{user.username}</p>
      <p>{user.bio}</p>
      <p>Reputation: {user.reputation}</p>
    </div>
  );
}
```

---

## Error Handling

### Global Error Handling

Errors are automatically handled by axios interceptors:

1. **401 Unauthorized**: Attempts token refresh, then redirects to login
2. **400 Bad Request**: Returns validation errors
3. **403 Forbidden**: Returns permission error
4. **404 Not Found**: Returns not found error
5. **500 Server Error**: Returns server error

### Manual Error Handling

```tsx
try {
  const data = await UserService.getUserById(userId);
  setUser(data);
} catch (err: any) {
  if (err.errors) {
    // Validation errors
    err.errors.forEach((error: { field: string; message: string }) => {
      console.error(`${error.field}: ${error.message}`);
    });
  } else {
    // General error
    console.error(err.message);
  }
}
```

---

## Examples

### Complete Examples

See the following files for complete integration examples:

1. **Authentication**: `/app/(auth)/login/page.tsx`
2. **Protected Routes**: `/app/(main)/dashboard/page.tsx`
3. **API Service**: `/lib/api/services/auth.service.ts`
4. **Context Usage**: `/lib/context/AuthContext.tsx`

### Quick Reference

**Import API Client:**
```typescript
import apiClient from '@/lib/api/client';
```

**Import Endpoints:**
```typescript
import { API_ENDPOINTS } from '@/lib/api/endpoints';
```

**Import Types:**
```typescript
import type { User } from '@/lib/types/user.types';
import type { ApiResponse } from '@/lib/types/common.types';
```

**Import Context:**
```typescript
import { useAuth } from '@/lib/context/AuthContext';
import { useTheme } from '@/lib/context/ThemeContext';
```

---

## Best Practices

1. **Always use services** - Don't call axios directly from components
2. **Type everything** - Use TypeScript types for all API requests/responses
3. **Handle errors** - Always catch and handle errors appropriately
4. **Loading states** - Show loading indicators during API calls
5. **Optimistic updates** - Update UI before API response when appropriate
6. **Debounce searches** - Use debounce hook for search inputs
7. **Cache data** - Consider caching frequently accessed data
8. **Validate inputs** - Always validate user inputs before sending to API

---

## Testing API Integration

### Development Testing

1. Ensure backend is running on correct port
2. Check `.env.local` has correct API_BASE_URL
3. Open browser DevTools Network tab
4. Watch for API requests and responses
5. Check console for any errors

### Example Test

```typescript
// Test authentication
const testAuth = async () => {
  try {
    const result = await AuthService.login({
      emailOrUsername: 'test@example.com',
      password: 'Test123!@#',
    });
    console.log('Login successful:', result);
  } catch (error) {
    console.error('Login failed:', error);
  }
};
```

---

## Troubleshooting

### Common Issues

1. **CORS Errors**
   - Ensure backend allows your frontend origin
   - Check `withCredentials: true` in axios config

2. **401 Errors**
   - Check token is being stored correctly
   - Verify token is being sent in Authorization header
   - Check token hasn't expired

3. **Network Errors**
   - Verify backend is running
   - Check API_BASE_URL in .env.local
   - Ensure no firewall blocking requests

4. **Type Errors**
   - Ensure API response matches TypeScript types
   - Update types if API response structure changed

---

For more details, see:
- [ARCHITECTURE.md](./ARCHITECTURE.md) - Architecture overview
- [API-ENDPOINTS.md](../../../ideas-indpro/docs/API-ENDPOINTS.md) - Complete API reference
