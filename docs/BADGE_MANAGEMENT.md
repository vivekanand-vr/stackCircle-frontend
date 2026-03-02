# Badge Management System

This feature allows system users to create, edit, delete, and award badges to users on the platform.

## Overview

The badge management system is a complete feature implementation following the project's architecture patterns:

- **Type-safe**: Full TypeScript support with comprehensive types
- **Mobile-responsive**: Fully responsive design using Tailwind CSS
- **Theme-aware**: Supports both light and dark themes using the project's color variables
- **System-user only**: Only accessible to users with `isSystem: true`

## File Structure

```
lib/
├── types/
│   └── badge.types.ts               # Badge type definitions
├── api/
│   ├── endpoints.ts                 # Badge API endpoints (updated)
│   └── services/
│       └── badge.service.ts         # Badge API service functions
hooks/
├── useBadges.ts                     # Badge list management hook
├── useBadgeForm.ts                  # Badge creation/editing hook
└── index.ts                         # Hook exports (updated)
components/
├── badges/
│   ├── BadgeCard.tsx                # Badge display card
│   ├── BadgeFormModal.tsx           # Create/edit badge modal
│   └── AwardBadgeModal.tsx          # Award badge to user modal
├── shimmer/
│   └── BadgeCardSkeleton.tsx        # Loading skeleton
└── profile/
    └── ProfileDropdown.tsx          # Navigation link (updated)
app/
└── (authenticated)/
    └── badges/
        └── page.tsx                 # Badge management page
```

## Features

### 1. Badge CRUD Operations

**Create Badge**

- Upload badge icon (PNG, JPG, or SVG, max 2MB)
- Set badge name, description, and tier (Bronze, Silver, Gold, Platinum)
- Define requirement type (posts, reputation, likes, followers) and count
- Active/inactive status

**Edit Badge**

- Update any badge property
- Change active status
- Replace badge icon

**Delete Badge**

- Soft delete: Deactivates badge (users keep earned badges)
- Hard delete: Permanently removes badge from all users

### 2. Badge Filtering & Search

- Search by name or description
- Filter by tier (Bronze, Silver, Gold, Platinum)
- Filter by status (Active, Inactive, All)
- Pagination support

### 3. Award Badges

- Search and select users
- Manually award badges to specific users
- Duplicate prevention

### 4. Visual Design

**Tier Colors**

- Bronze: Orange tones
- Silver: Gray tones
- Gold: Yellow tones
- Platinum: Cyan tones

**Responsive Grid**

- 1 column on mobile
- 2 columns on desktop
- Cards with hover effects
- Clear visual hierarchy

## API Integration

### Endpoints Used

```typescript
BADGES: {
  BASE: '/badges',
  BY_ID: (id: string) => `/badges/${id}`,
  AWARD: (badgeId: string) => `/badges/${badgeId}/award`,
  HARD_DELETE: (id: string) => `/badges/${id}/hard`,
  USER_BADGES: (userId: string) => `/users/${userId}/badges`,
}
```

### Service Methods

```typescript
BadgeService.getBadges(params); // Get all badges with filters
BadgeService.getBadgeById(id); // Get single badge
BadgeService.createBadge(data); // Create new badge
BadgeService.updateBadge(id, data); // Update badge
BadgeService.deleteBadge(id); // Soft delete
BadgeService.hardDeleteBadge(id); // Hard delete
BadgeService.awardBadge(badgeId, userId); // Award to user
BadgeService.getUserBadges(userId); // Get user's badges
```

## Usage

### Accessing Badge Management

1. Log in as a system user (`isSystem: true`)
2. Click on your profile picture in the navbar
3. Click "Manage Badges" in the dropdown menu
4. Navigate to `/badges`

### Creating a Badge

1. Click "Create Badge" button
2. Upload an icon (optional)
3. Enter badge name (3-100 characters)
4. Enter description (10-500 characters)
5. Select tier (Bronze, Silver, Gold, Platinum)
6. Choose requirement type (posts, reputation, likes, followers)
7. Set requirement count (minimum 1)
8. Click "Create Badge"

### Editing a Badge

1. Click the three-dot menu on a badge card
2. Select "Edit"
3. Modify desired fields
4. Toggle active status if needed
5. Click "Update Badge"

### Awarding a Badge

1. Click the three-dot menu on a badge card
2. Select "Award"
3. Search for a user by username or email
4. Select the user from results
5. Click "Award Badge"

### Deleting a Badge

**Soft Delete (Recommended)**

1. Click the three-dot menu on a badge card
2. Select "Deactivate"
3. Confirm action
4. Badge is hidden from new awards but users keep earned badges

**Hard Delete (Use with caution)**

1. Click the three-dot menu on a badge card
2. Select "Delete Permanently"
3. Confirm action
4. Badge is removed from all users

## Hooks Documentation

### useBadges

Manages badge list state, filtering, and pagination.

```typescript
const {
  badges, // Array of badges
  isLoading, // Loading state
  total, // Total badge count
  page, // Current page
  totalPages, // Total pages
  filters, // Current filters
  setFilters, // Update filters
  goToPage, // Navigate to page
  refresh, // Refresh list
  deleteBadge, // Soft delete
  hardDeleteBadge, // Hard delete
} = useBadges();
```

### useBadgeForm

Manages badge creation, editing, and awarding.

```typescript
const {
  isSubmitting, // Submission state
  error, // Error message
  createBadge, // Create badge function
  updateBadge, // Update badge function
  awardBadge, // Award badge function
  clearError, // Clear error state
} = useBadgeForm();
```

## Type Definitions

### Badge

```typescript
interface Badge {
  id: string;
  name: string;
  description: string;
  icon?: string | null;
  tier: BadgeTier;
  requirement: BadgeRequirement;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}
```

### BadgeTier

```typescript
enum BadgeTier {
  BRONZE = 'BRONZE',
  SILVER = 'SILVER',
  GOLD = 'GOLD',
  PLATINUM = 'PLATINUM',
}
```

### BadgeRequirement

```typescript
interface BadgeRequirement {
  type: 'posts' | 'reputation' | 'likes' | 'followers';
  count: number;
}
```

## Security

- Route protected with system user check
- Redirects non-system users to `/feed`
- Shows error toast on unauthorized access
- All API calls require authentication token
- Backend validates system user status

## Mobile Responsiveness

- Responsive grid layout (1 column mobile, 2 columns desktop)
- Touch-friendly buttons and dropdowns
- Optimized forms for mobile input
- Scrollable modals with proper spacing
- Adaptive font sizes and spacing

## Color Scheme

All colors use the project's CSS variables from `globals.css`:

- `--primary`: Main purple for primary actions
- `--secondary`: Lighter purple for secondary elements
- `--bg-base`: Background colors
- `--text-base`: Text colors
- `--border`: Border colors
- Status colors: success, warning, error

## Best Practices

1. **Badge Icons**: Use simple, recognizable icons for better UX
2. **Descriptions**: Write clear, motivating descriptions
3. **Requirements**: Set achievable milestones
4. **Tiers**: Use tiers to create progression
5. **Active Status**: Only activate when requirements are finalized
6. **Hard Delete**: Use sparingly, only for test/duplicate badges

## Future Enhancements

Potential improvements:

- Badge preview in user profiles
- Badge statistics and analytics
- Bulk badge operations
- Badge categories/tags
- Badge rarity indicators
- Achievement notifications
- Badge leaderboards
- Custom badge colors
- Badge progression tracking

## Troubleshooting

**Badge not appearing in list**

- Check if filters are applied
- Verify badge was created successfully
- Check active/inactive status

**Cannot award badge**

- Verify user exists
- Check if user already has the badge
- Ensure badge is active

**Icon upload fails**

- Check file size (max 2MB)
- Verify file type (PNG, JPG, SVG)
- Check network connection

**Access denied**

- Verify user has `isSystem: true`
- Check authentication status
- Ensure valid session token
