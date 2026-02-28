# StackCircle Frontend

A modern, type-safe technical discussion platform built with Next.js 16, React 19, and TypeScript 5. Features a clean architecture with separation of concerns, custom hooks pattern, and comprehensive theming system.

[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue)](https://www.typescriptlang.org/)
[![Next.js](https://img.shields.io/badge/Next.js-16-black)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61dafb)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38bdf8)](https://tailwindcss.com/)

## Overview

StackCircle frontend is the user interface for a technical discussion platform, connecting to the StackCircle backend API. It provides a seamless experience for creating posts, engaging in discussions, managing profiles, and community interactions.

**Key Highlights:**
- **Clean Architecture**: Separation of UI, business logic, and data layers
- **Custom Hooks Pattern**: All business logic encapsulated in reusable hooks
- **Advanced Theming**: Complete dark/light mode with CSS custom properties
- **Mobile-First**: Fully responsive design with Tailwind breakpoints
- **Type-Safe**: Strict TypeScript throughout with no `any` types
- **Performance**: Optimized rendering with loading skeletons

## Features

### Core Features

**Authentication & Authorization**
- User registration and login with JWT authentication
- Automatic token refresh and injection
- Protected routes with auth context
- Session persistence with localStorage

**Post Management**
- Create, edit, and delete posts with markdown support
- Multiple post types: Question, Problem, Idea, Tutorial, Discussion, Showcase, Announcement
- Rich markdown editor with preview
- Tag and category organization
- Draft and publish status

**Comments & Discussions**
- Threaded comment system with nested replies
- Real-time comment interactions
- Edit and delete functionality
- Markdown support in comments

**User Profiles & Social**
- Customizable profiles with bio, location, social links
- Profile image upload and management
- User statistics (posts, comments, likes, followers, following)
- Reputation system with visual indicators
- Personal post collection
- Profile edit and account settings
- View other users' profiles by username
- Follow/unfollow users
- Followers and following lists with search
- User discovery with paginated user lists
- Real-time follower count updates

**Notifications**
- Real-time notifications via WebSocket (Socket.IO)
- Smart polling fallback when WebSocket is disabled/disconnected
- Unread count badge with live updates
- Notification dropdown with mark as read/unread
- Delete individual or bulk notifications
- Notification types: Follow, Post Like, Post Comment, Comment Reply, Comment Like
- Page Visibility API integration (pauses polling when tab hidden)
- Configurable polling interval (default: 3 minutes)

**Content Discovery**
- Home feed with multiple sort options (For You, Newest, Popular, Trending)
- Search functionality with debounced input
- Top liked posts sidebar
- Tag and category filtering
- Pagination with load more

**UI/UX Features**
- Dark and light theme with system preference detection
- Smooth transitions and animations
- Loading skeletons for better perceived performance
- Empty states with contextual messaging
- Toast notifications for user feedback
- Responsive navigation with mobile menu

### Technical Features

**Architecture & Patterns**
- **App Router**: Next.js 16 with file-based routing
- **Component Architecture**: UI components separated from business logic
- **Custom Hooks**: All API calls and state management in hooks
- **Service Layer**: Typed API services with Axios
- **Context Providers**: Global state for auth and theme
- **Type Safety**: Comprehensive TypeScript types and interfaces

**API Integration**
- Axios client with request/response interceptors
- Automatic auth token injection
- Error handling and retry logic
- Centralized endpoint definitions
- Type-safe API responses

**State Management**
- React Context for global state (Auth, Theme)
- Local component state with useState
- Server state management in custom hooks
- URL state with Next.js routing

**Developer Experience**
- Hot reload in development
- ESLint for code quality
- Prettier for code formatting
- Intuitive folder structure
- JSDoc comments for complex functions

## Tech Stack

### Core Technologies
| Technology | Version | Purpose |
|------------|---------|----------|
| **Next.js** | 16.1.6 | React framework with App Router |
| **React** | 19.2.3 | UI library |
| **TypeScript** | 5.x | Type-safe JavaScript |
| **Tailwind CSS** | 4.x | Utility-first CSS framework |

### Key Dependencies
- **axios** (1.13.5) - HTTP client
- **socket.io-client** (4.x) - WebSocket client for real-time notifications
- **date-fns** (4.1.0) - Date utilities
- **lucide-react** (0.575.0) - Icon library
- **@uiw/react-md-editor** (4.0.11) - Markdown editor
- **react-markdown** (10.1.0) - Markdown renderer
- **zod** (4.3.6) - Schema validation
- **js-cookie** (3.0.5) - Cookie management
- **class-variance-authority** (0.7.1) - Variant management
- **clsx** & **tailwind-merge** - Class name utilities

### Development Tools
- **ESLint** (9.x) - Code linting
- **Prettier** (3.8.1) - Code formatting
- **TypeScript** (5.x) - Type checking

## Quick Start

### Prerequisites

- Node.js 18+ and npm
- Backend API running on `http://localhost:8000` (see [backend setup](../ideas-indpro/README.md))

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd ideas-indpro-ui

# Install dependencies
npm install

# Create environment file
cp .env.example .env.local

# Edit .env.local with your configuration
# NEXT_PUBLIC_API_BASE_URL=http://localhost:8000/api
# NEXT_PUBLIC_APP_NAME=StackCircle
# NEXT_PUBLIC_APP_URL=http://localhost:3000

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Documentation

Comprehensive documentation is available in the `/docs` folder:

- **[ARCHITECTURE.md](./docs/ARCHITECTURE.md)** - Complete architecture guide, project structure, component patterns, hooks, API integration, theming system, and mobile responsiveness
- **[SETUP.md](./docs/SETUP.md)** - Detailed setup instructions, available scripts, development workflow, and troubleshooting
- **[CONTRIBUTING.md](./docs/CONTRIBUTING.md)** - How to contribute, add pages/components, create hooks, add API functions, and maintain consistency

## Project Structure

```
ideas-indpro-ui/
├── app/                          # Next.js App Router pages
│   ├── (auth)/                  # Auth pages (login, register)
│   ├── create-post/             # Create post page
│   ├── edit-post/[id]/          # Edit post page
│   ├── my-posts/                # User's posts
│   ├── post/[id]/               # Post detail
│   ├── profile/                 # User profile
│   ├── user/[username]/         # View other user profiles
│   ├── users/                   # User lists (all, followers, following)
│   ├── layout.tsx               # Root layout
│   ├── page.tsx                 # Home page
│   └── providers.tsx            # Context providers
│
├── components/                   # React components
│   ├── ui/                      # Reusable UI components
│   ├── layout/                  # Layout components
│   ├── auth/                    # Auth components
│   ├── posts/                   # Post components
│   ├── profile/                 # Profile components
│   ├── users/                   # User components
│   ├── home/                    # Home components
│   └── shimmer/                 # Loading skeletons
│
├── hooks/                        # Custom hooks (business logic)
│   ├── useHomeFeed.ts           # Home feed logic
│   ├── usePostDetail.ts         # Post detail logic
│   ├── useManagePost.ts         # Post CRUD
│   ├── useProfile.ts            # User profile logic
│   ├── useUserProfile.ts        # View other user profiles
│   ├── useUsersList.ts          # User lists logic
│   └── ...
│
├── lib/                          # Core library
│   ├── api/                     # API layer
│   │   ├── client.ts            # Axios instance
│   │   ├── endpoints.ts         # Endpoint definitions
│   │   └── services/            # API services
│   ├── context/                 # React contexts
│   ├── hooks/                   # Utility hooks
│   ├── types/                   # TypeScript types
│   └── utils/                   # Helper functions
│
├── config/                       # Configuration
├── docs/                         # Documentation
└── public/                       # Static assets
```

## Available Scripts

```bash
npm run dev      # Start development server (http://localhost:3000)
npm run build    # Create production build
npm run start    # Start production server
npm run lint     # Run ESLint
npm run format   # Format code with Prettier
```

## Architecture Highlights

### Component Pattern

```tsx
// Page component uses hooks for logic
export default function HomePage() {
  const { posts, isLoading, handleLoadMore } = useHomeFeed();
  
  return (
    <div>
      {isLoading ? <PostsListSkeleton /> : (
        posts.map(post => <PostCard {...post} />)
      )}
    </div>
  );
}
```

### Custom Hook Pattern

```tsx
// Hook handles all business logic
export function useHomeFeed() {
  const [posts, setPosts] = useState([]);
  
  useEffect(() => {
    const fetchPosts = async () => {
      const data = await PostService.getPosts();
      setPosts(data);
    };
    fetchPosts();
  }, []);
  
  return { posts, isLoading };
}
```

### API Service Pattern

```tsx
// Service provides typed API functions
export const PostService = {
  async getPosts(filters?: PostFilters): Promise<PaginatedResponse<Post>> {
    const response = await apiClient.get(API_ENDPOINTS.POSTS.BASE, { params: filters });
    return response.data.data;
  },
};
```

### Theming

```tsx
// Use theme colors from globals.css
<div className="bg-base-100 text-base-content border-base-300">
  <button className="bg-primary hover:bg-primary/90">
    Click Me
  </button>
</div>
```

## Backend Integration

This frontend connects to the StackCircle backend REST API:

- **Backend Repository**: `ideas-indpro/`
- **API Base URL**: `http://localhost:8000/api`
- **Authentication**: JWT tokens with Bearer scheme
- **API Documentation**: Available at `http://localhost:8000/api-docs`

Backend features:
- User management and authentication
- Post CRUD with markdown support
- Comment system with nested replies
- Reactions (like/dislike)
- User follow/unfollow system
- Followers and following management
- User discovery and search
- File uploads (images, attachments)
- Tags and categories
- Search and filtering
- Pagination

See [backend README.md](../ideas-indpro/README.md) and [PRODUCT.md](../ideas-indpro/docs/PRODUCT.md) for complete backend documentation.

## Contributing

We welcome contributions! Please read our [CONTRIBUTING.md](./docs/CONTRIBUTING.md) guide for:

- Project architecture and patterns
- How to add pages and components
- Creating custom hooks
- Adding API functions and endpoints
- Adding helper utilities
- Creating loading skeletons
- Mobile responsiveness guidelines
- Theming guidelines
- Code style and conventions

### Quick Contribution Steps

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Make your changes following our patterns
4. Run linting: `npm run lint`
5. Format code: `npm run format`
6. Commit changes: `git commit -m 'feat: add amazing feature'`
7. Push to branch: `git push origin feature/amazing-feature`
8. Open a Pull Request

## Roadmap

- [x] User following system
- [x] Real-time notifications with WebSockets
- [ ] Advanced search with filters
- [ ] Bookmarking system
- [ ] Badge and reputation system
- [ ] Post reactions (beyond like/dislike)
- [ ] Rich text editor improvements
- [ ] Accessibility improvements (WCAG 2.1 AA)
- [ ] Performance optimizations
- [ ] Progressive Web App (PWA) support

## License

This project is part of the StackCircle platform.

## Support

For issues and questions:
- Create an issue in the repository
- Check the [documentation](./docs/)
- Review the [setup guide](./docs/SETUP.md)
- See [troubleshooting](./docs/SETUP.md#troubleshooting)

---
