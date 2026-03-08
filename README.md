# StackCircle Frontend

A modern, type-safe technical discussion platform built with Next.js 16, React 19, and TypeScript 5. Features a clean architecture with separation of concerns, custom hooks pattern, and comprehensive theming system.

<div align="center">

[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue)](https://www.typescriptlang.org/)
[![Next.js](https://img.shields.io/badge/Next.js-16-black)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61dafb)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38bdf8)](https://tailwindcss.com/)

</div>

## Overview

StackCircle frontend is the user interface for a technical discussion platform, connecting to the StackCircle backend API. It provides a seamless experience for creating posts, engaging in discussions, managing profiles, and community interactions.

**Key Highlights:**
- **Clean Architecture**: Separation of UI, business logic, and data layers
- **Custom Hooks Pattern**: All business logic encapsulated in reusable hooks
- **Advanced Theme Customization**: 7 preset themes plus custom color schemes with export/import
- **Mobile-First**: Fully responsive design with Tailwind breakpoints
- **Type-Safe**: Strict TypeScript throughout with no `any` types
- **Performance**: Optimized rendering with loading skeletons
- **Real-time**: WebSocket notifications with smart polling fallback

## Features

### Core Features

**Authentication & Authorization**
- User registration and login with JWT authentication
- **Email Verification**: Complete verification workflow with resend capability
- **Password Management**: Forgot password, reset password, change password
- Automatic token refresh and injection
- Protected routes with auth context
- **System Users**: Special role with moderation and administrative privileges
- Session persistence with localStorage

**Post Management**
- Create, edit, and delete posts with markdown support
- **7 Post Types**: Question, Problem, Idea, Tutorial, Discussion, Showcase, Announcement
- **Post Status**: Draft, Published, Archived, Deleted
- Rich markdown editor with live preview
- **YouTube Video Embedding**: Auto-detection and responsive embedding (paste YouTube links)
- **Import Markdown**: Import .md files directly
- **Code Syntax Highlighting**: GitHub Flavored Markdown support
- Tag and category organization with autocomplete
- **Post Actions**: Like/dislike, bookmark, share, report
- Bookmark posts for later reference with visual indicators
- View counts and popularity tracking

**Comments & Discussions**
- Threaded comment system with nested replies
- Real-time comment interactions
- **User Mentions**: @mention users with autocomplete dropdown
- Edit and delete functionality
- Markdown support in comments with preview
- **Comment Reactions**: Like and dislike comments
- **Report Comments**: Flag inappropriate comments

**User Profiles & Social**
- **Comprehensive Profiles**:
  - Basic info (name, username, email, phone)
  - Bio, location, company, job title
  - Skills array
  - Profile image upload
  - Social links (website, GitHub, LinkedIn)
- **User Statistics**:
  - Post count, comment count, like count
  - Follower/following counts
  - Reputation score with visual indicators
  - Badge collection display
- **Social Features**:
  - Follow/unfollow users with real-time updates
  - View followers and following lists with search
  - User discovery with paginated user lists
  - View other users' profiles by username
  - Personal post collection
- **Account Settings**:
  - Edit profile information
  - Change password with validation
  - Upload/update profile image
  - Email and phone verification status

**Badge System**
- **Badge Management** (System Users Only):
  - Create custom badges with names, descriptions, and icons
  - **4 Tier System**: Bronze, Silver, Gold, Platinum
  - **Requirement Types**: Posts count, Reputation score, Likes received, Follower count
  - Upload custom badge icons
  - Activate/deactivate badges
  - Edit badge details
  - Soft delete and hard delete badges
- **Badge Awards**:
  - Award badges manually to deserving users
  - Automatic badge earning based on requirements
  - Badge earned timestamp tracking
- **Badge Display**:
  - Visual badge icons on user profiles
  - Badge modal for viewing all user badges
  - Badge count display
  - Filtering and search in badge management
  - Pagination for large badge collections

**Reporting & Moderation System**
- **Content Reporting**:
  - Report posts and comments
  - **7 Report Types**: Spam, Offensive, Harassment, Misinformation, Copyright, Off-topic, Other
  - Custom reason text field
  - One-click reporting from post/comment actions
- **Report Management** (System Users):
  - Comprehensive reports dashboard
  - **Report Statistics**: Total counts, status breakdown, content type analysis
  - **4 Report Statuses**: Pending, Reviewing, Resolved, Dismissed
  - Filter by status, type, reporter, or content
  - Add resolution notes
  - Update report status
  - Delete reports
  - Paginated report lists with search
- **Moderation Powers** (System Users):
  - Edit or delete any post/comment
  - Pin and lock posts
  - Access to all reports
  - Platform-wide announcements

**Notifications**
- **Real-time Notifications**: 
  - WebSocket integration with Socket.IO
  - Automatic reconnection (max 3 attempts)
  - **Smart Polling Fallback**: Activates when WebSocket disconnected
  - **Page Visibility API**: Pauses polling when tab hidden, resumes on focus
  - Configurable polling interval (default: 3 minutes)
- **Notification Types**:
  - User follow
  - Post like
  - Post comment
  - Comment reply
  - Comment like
  - **System announcements** (platform-wide)
- **Notification Features**:
  - Unread count badge with live updates
  - Notification dropdown in navbar
  - Mark as read/unread individual notifications
  - Delete individual or all notifications
  - Interactive items with links to content
  - Avatar display for notification sender
  - Timestamp with relative time (e.g., "2 hours ago")
- **System Announcements** (System Users):
  - Create platform-wide announcements
  - All users receive announcement notifications
  - Dismissible announcement modal
  - Priority messaging system

**Content Discovery & Search**
- **Advanced Search**:
  - Full-text search across post titles and content
  - Debounced search input for performance
  - Real-time search results
- **Advanced Post Filtering**:
  - Filter by post type (Question, Tutorial, etc.)
  - Filter by tags (multi-select)
  - Filter by author
  - Filter by category
  - Combine multiple filters
- **6 Sort Options**:
  - **For You**: Personalized feed based on activity
  - **Newest**: Most recent posts
  - **Oldest**: Oldest posts first
  - **Popular**: All-time most liked
  - **Trending**: Recent popularity surge
  - **Most Liked**: Highest like count
  - **Most Commented**: Most discussion activity
- **User Discovery**:
  - All users list with pagination
  - Search users by name/username
  - User mention search for @mentions
  - View followers/following lists with search

**Feed System**
- **Multiple Feed Views**:
  - **Home/Landing Feed**: Public posts for visitors
  - **Main Feed**: Personalized authenticated feed
  - **My Posts**: User's own posts with management
  - **Saved Posts**: Dedicated bookmarked posts page
  - **User Profile Feed**: View posts by specific user
- **Feed Features**:
  - Infinite scroll with "Load More" pagination
  - Sort and filter controls
  - **Top Liked Posts Sidebar**: Trending content widget
  - **User Badges Sidebar**: Display earned badges
  - Empty states with call-to-action
  - Loading skeletons for smooth UX
  - Post count and pagination info

**Guided Tour System**
- **Interactive Onboarding**:
  - Step-by-step tour for new users
  - Highlights key features with tooltips
  - Skip or complete tour options
  - **Persistent State**: Tour completion saved
  - **Resumable**: Continue tour across pages
  - **Responsive**: Adapts to mobile and desktop
- **Tour Features**:
  - Create post tutorial
  - Search and filter walkthrough
  - Post interaction guide
  - Profile and settings overview
  - Notification system introduction
  - Customizable tour steps via configuration
  - Auto-start for first-time users

**Content Organization**
- **Tag System**:
  - Create and manage tags
  - **Tag Autocomplete**: Suggestions while typing
  - Popular tags list
  - Tag search functionality
  - Filter posts by single or multiple tags
  - Tag usage statistics
- **Category System**:
  - Predefined post categories
  - Assign category during post creation
  - Filter posts by category
  - Category-based organization

**UI/UX Features**
- **Advanced Theme System**:
  - **7 Preset Themes**: Royal Purple, Ocean Blue, Forest Green, Sunset Orange, Rose Pink, Midnight, Monochrome
  - **Custom Color Schemes**: Create and customize your own color palettes
  - **Dual Mode Customization**: Separate colors for light and dark modes
  - **Real-time Preview**: See changes instantly as you customize
  - **Export/Import Themes**: Share custom themes via JSON
  - **Theme Persistence**: Preferences saved in localStorage
  - System preference detection for auto theme selection
  - Smooth transitions between theme changes
- Loading skeletons for better perceived performance
- Empty states with contextual messaging
- Toast notifications for user feedback
- Responsive navigation with mobile menu
- Smooth animations and transitions throughout the app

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
- **remark-gfm** (4.0.1) - GitHub Flavored Markdown support
- **rehype-raw** (7.0.0) - HTML support in markdown
- **unist-util-visit** (5.0.0) - Syntax tree traversal for custom rehype plugins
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
│   ├── (authenticated)/         # Protected route group
│   │   ├── layout.tsx           # Authenticated layout with notifications
│   │   ├── feed/                # Main discussion feed
│   │   ├── create-post/         # Create post page
│   │   ├── edit-post/[id]/      # Edit post page (dynamic)
│   │   ├── post/[id]/           # Post detail page (dynamic)
│   │   ├── posts/               # All posts page
│   │   ├── my-posts/            # User's posts with management
│   │   ├── saved-posts/         # Bookmarked posts page
│   │   ├── profile/             # Current user profile
│   │   ├── user/[username]/     # View other user profiles (dynamic)
│   │   ├── users/               # User discovery and lists
│   │   ├── badges/              # Badge management (system users only)
│   │   └── reports/             # Reports management (system users only)
│   ├── login/                   # Login page with OAuth
│   ├── register/                # Registration page
│   ├── verify-email/            # Email verification page
│   ├── forgot-password/         # Forgot password page
│   ├── markdown-guide/          # Markdown syntax guide
│   ├── forbidden.tsx            # 403 Forbidden page
│   ├── not-found.tsx            # 404 Not found page
│   ├── layout.tsx               # Root layout
│   ├── page.tsx                 # Home/landing page
│   └── providers.tsx            # Context providers wrapper
│
├── components/                   # React components
│   ├── ui/                      # Reusable UI components (Button, Input, Dropdown, etc.)
│   ├── layout/                  # Layout components (Navbar, PageHeader)
│   ├── auth/                    # Auth components (LoginForm, RegisterForm, etc.)
│   ├── posts/                   # Post components (PostCard, PostDetails, Comments, etc.)
│   ├── profile/                 # Profile components (ProfileCard, ProfileEdit, etc.)
│   ├── badges/                  # Badge system components
│   ├── reports/                 # Reporting system components
│   ├── users/                   # User components (UserCard)
│   ├── notifications/           # Notification components
│   ├── feed/                    # Feed components (SortFilter, GuidedTour)
│   ├── guards/                  # Route guards (SystemGuard)
│   ├── theme/                   # Theme components (ThemeToggle)
│   └── shimmer/                 # Loading skeletons
│
├── hooks/                        # Custom hooks organized by feature
│   ├── authentication/          # Auth hooks (useLogin, useRegister, etc.)
│   ├── posts/                   # Post hooks (useHomeFeed, usePostDetail, etc.)
│   ├── comments/                # Comment hooks
│   ├── profile/                 # Profile hooks
│   ├── users/                   # User hooks (useUserProfile, useUsersList)
│   ├── badges/                  # Badge system hooks
│   ├── reports/                 # Reporting hooks
│   ├── mentions/                # Mention system hooks
│   ├── tags/                    # Tag hooks
│   ├── notifications/           # Notification hooks
│   ├── feed/                    # Feed hooks (useTour)
│   ├── common/                  # Common utility hooks
│   └── index.ts                 # Hook exports
│
├── lib/                          # Core library
│   ├── api/                     # API layer
│   │   ├── client.ts            # Axios instance with interceptors
│   │   ├── endpoints.ts         # Centralized endpoint definitions
│   │   └── services/            # API services (auth, posts, badges, reports, etc.)
│   ├── context/                 # React contexts (Auth, Theme, Tour, Notifications)
│   ├── types/                   # TypeScript types (post, user, badge, report, etc.)
│   ├── utils/                   # Helper functions
│   └── constants/               # App constants (mdEditor, themes, tour)
│
├── config/                       # Configuration (env.ts)
├── docs/                         # Documentation (ARCHITECTURE, SETUP, CONTRIBUTING)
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

## Featured Capabilities

### YouTube Video Embedding

The platform supports automatic YouTube video embedding in markdown posts:

**How to Use:**
1. **Paste YouTube Link**: Simply paste any YouTube URL in your post editor
2. **Auto-Format**: The URL is automatically formatted as a markdown link: `[YouTube Video](url)`
3. **Live Preview**: See the embedded video in the editor preview pane
4. **Responsive Embed**: Videos are rendered with a responsive 16:9 aspect ratio

**Supported Formats:**
- `https://www.youtube.com/watch?v=VIDEO_ID`
- `https://youtu.be/VIDEO_ID`
- `https://www.youtube.com/embed/VIDEO_ID`
- Both with and without query parameters (e.g., `?si=...`)

**Technical Implementation:**
- Custom rehype plugin (`rehype-youtube.ts`) parses markdown AST
- Detects YouTube URLs in paragraphs and markdown links
- Replaces with responsive iframe embeds
- Maintains valid HTML structure (no hydration errors)
- Works seamlessly with `react-markdown` and GitHub Flavored Markdown

### Bookmarking System

Users can bookmark posts for quick access later:

**Features:**
- **One-Click Bookmarking**: Save or unsave posts with a single click
- **Visual Indicator**: Bookmark icon turns yellow when post is bookmarked
- **Persistent State**: Bookmark status is synced with backend
- **Quick Access**: View all bookmarked posts from your profile
- **Real-time Updates**: Instant feedback with toast notifications

**Implementation:**
- API endpoints: `POST/DELETE /posts/{id}/bookmark`
- Custom hook: `useBookmark` for state management
- Integrated in post detail view with Lucide React icons
- Type-safe with `isBookmarked` field in Post interface

### Theme Customization System

The platform features a comprehensive theme customization system with preset and custom themes:

**How to Use:**
1. **Access Theme Customizer**: Click the palette icon in the navbar
2. **Choose Preset**: Select from 7 beautiful preset themes with instant preview
3. **Customize Colors**: Create custom color schemes for light and dark modes
4. **Export/Import**: Share your custom themes via JSON

**Preset Themes:**
- **Royal Purple** (Default) - Elegant monochromatic purple palette
- **Ocean Blue** - Calm and professional blue tones  
- **Forest Green** - Natural and refreshing green palette
- **Sunset Orange** - Warm and energetic orange hues
- **Rose Pink** - Elegant and modern pink tones
- **Midnight** - Deep and sophisticated dark blues
- **Monochrome** - Classic black and white

**Customization Options:**
- Primary, Secondary, Accent colors
- Background colors (Base, Secondary, Tertiary)
- Text colors and borders
- Status colors (Success, Warning, Error, Info)
- Separate configurations for light and dark modes
- Real-time preview of changes
- Persistent theme preferences

**Technical Implementation:**
- Theme definitions in `lib/constants/themes.ts`
- ThemeManager utility for color manipulation
- CSS custom properties for dynamic theming
- ThemeContext for global theme state
- Type-safe theme configurations
- localStorage persistence

## Backend Integration

This frontend connects to the StackCircle backend REST API:

- **Backend Repository**: `stack-circle-backend/`
- **API Base URL**: `http://localhost:8000/api`
- **Authentication**: JWT tokens with Bearer scheme
- **API Documentation**: Available at `http://localhost:8000/api-docs`

Backend features:
- User management and authentication 
- Email verification and password reset
- Post CRUD with markdown support and YouTube embedding
- Post bookmarking system
- Comment system with nested replies and mentions
- Reactions (like/dislike) for posts and comments
- **Badge system**: Create, manage, and award badges to users
- **Reporting system**: Content moderation with reports management
- User follow/unfollow system
- Followers and following management
- User discovery and search
- Real-time notifications with WebSocket (Socket.IO)
- System announcements for platform-wide messages
- File uploads (images, attachments)
- Tags with autocomplete and categories
- Advanced search and filtering
- Pagination and sorting
- Role-based access control (User, System User)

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

### Completed Features 
- [x] Create/Update/Share posts
- [x] Like & dislike posts, comments
- [x] Reporting posts and comments
- [x] User following system
- [x] Real-time notifications with WebSockets
- [x] YouTube video embedding in posts
- [x] Bookmarking system with dedicated page
- [x] Badge system (create, manage, award badges)
- [x] Reporting & moderation system
- [x] User mentions (@username) with autocomplete
- [x] Guided tour for new users
- [x] Email verification workflow
- [x] Password reset functionality
- [x] System user role with moderation powers
- [x] Advanced post filtering
- [x] Tag autocomplete system
- [x] User discovery and profile viewing
- [x] Mobile responsive design
- [x] Advanced theme customization (7 presets + custom colors)
- [x] Markdown import functionality
- [x] Markdown help guide
