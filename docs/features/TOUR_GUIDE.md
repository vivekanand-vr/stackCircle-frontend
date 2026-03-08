# Guided Tour System Documentation

## Overview

The Guided Tour system provides an interactive, **multi-page onboarding experience** for new users. It guides users through the feed page first, then automatically navigates to the create-post page to teach them how to share content. The tour uses spotlight effects, smooth transitions, and intelligent cross-page navigation.

## Multi-Page Tour Flow

### Complete User Journey

**Phase 1: Feed Page (11 steps)**
1. Welcome to StackCircle
2. Create Post button
3. Search & Filter
4. Posts Feed
5. User Badges
6. Trending Posts
7. Discover Users
8. Notifications
9. Theme Toggle
10. Theme Customizer
11. Profile & Ready to Create (prompts navigation)

**Phase 2: Automatic Navigation**
- Last feed step triggers `continueTour()` → Sets sessionStorage flag
- Navigates to `/create-post`
- Create-post page detects flag and auto-starts tour

**Phase 3: Create Post Page (9 steps)**
1. Title Input
2. Post Type Selection
3. Tags
4. Image Upload
5. Markdown Help
6. Editor
7. Live Preview
8. Submit Button
9. Completion & Welcome

### State Management
- **localStorage**: `stackcircle_tour_completed` - Permanent tour completion status
- **sessionStorage**: `stackcircle_tour_continue` - Temporary cross-page navigation flag

## Architecture

### Core Components

1. **GuidedTour Component** (`components/feed/GuidedTour.tsx`)
   - Main tour display component
   - Handles spotlight effects, tooltips, and navigation
   - Manages positioning and responsive behavior

2. **TourContext** (`lib/context/TourContext.tsx`)
   - Global tour state management
   - Persists tour completion status in localStorage
   - Provides tour control methods across the app

3. **Tour Steps Configuration** (`lib/constants/tour.ts`)
   - **feedTourSteps**: Main feed page tour (11 steps)
   - **createPostTourSteps**: Create post page tour (9 steps)
   - Contains step content, targets, and placement

## How It Works

### 1. Tour Activation

The tour automatically starts for first-time users after the page loads:

```tsx
// In feed/page.tsx
useEffect(() => {
  if (!hasCompletedTour && !isLoading && posts.length > 0) {
    const timer = setTimeout(() => {
      startTour();
    }, 1000);
    return () => clearTimeout(timer);
  }
}, [hasCompletedTour, isLoading, posts.length, startTour]);
```

### 2. Element Targeting

Each tour step targets an element using the `data-tour` attribute:

```tsx
<Button data-tour="create-post-button">Create Post</Button>
```

The GuidedTour component finds elements by:

1. First checking for `data-tour` attribute
2. Falling back to CSS selector if not found

### 3. Positioning System

The tour calculates tooltip position based on:

- Target element location (`getBoundingClientRect()`)
- Placement preference (`top`, `bottom`, `left`, `right`)
- Viewport boundaries
- Navbar height (to avoid overlap)
- Mobile vs Desktop screen size

### 4. Scroll Behavior

When navigating to a new step:

1. Checks if element is visible
2. Scrolls element into view if needed (accounting for navbar)
3. Calculates tooltip and spotlight positions
4. Applies spotlight effect to element
5. Shows tooltip with fade-in animation

## Adding New Tour Steps

### Step 1: Add data-tour Attribute

Add a unique identifier to your target element:

```tsx
<div data-tour="my-new-feature" className="...">
  {/* Your component */}
</div>
```

**Naming Convention:**

- Use kebab-case
- Be descriptive
- Examples: `create-post-button`, `search-filter`, `notifications-button`

### Step 2: Add Tour Step Configuration

Edit `lib/constants/tour.ts`:

```typescript
export const feedTourSteps: TourStep[] = [
  // ... existing steps
  {
    target: 'my-new-feature',
    title: '✨ My New Feature',
    content: "Brief description of what this feature does and why it's useful.",
    placement: 'bottom', // or 'top', 'left', 'right'
  },
  // ... more steps
];
```

**Step Properties:**

- `target`: The data-tour ID or CSS selector
- `title`: Short, catchy title (20-40 chars, emoji optional)
- `content`: Detailed description (2-3 sentences, ~100-150 chars)
- `placement`: Where tooltip appears relative to element
  - `'bottom'`: Below element (default)
  - `'top'`: Above element
  - `'left'`: Left of element
  - `'right'`: Right of element

### Step 3: Handle Mobile Responsiveness (if needed)

If your element is hidden on mobile, filter it out in `lib/utils/helpers.ts`:

```typescript
export function getFilteredTourSteps(steps: TourStep[], isMobile: boolean): TourStep[] {
  if (!isMobile) return steps;

  return steps.filter((step) => {
    // Hide sidebar on mobile
    if (step.target === 'trending-sidebar') return false;
    // Hide your mobile-only hidden element
    if (step.target === 'my-desktop-only-feature') return false;
    return true;
  });
}
```

### Step 4: Test on Multiple Viewports

- Test on desktop (1920x1080, 1366x768)
- Test on tablet (768x1024)
- Test on mobile (375x667, 414x896)
- Verify scroll behavior doesn't hide elements behind navbar
- Check tooltip positioning doesn't go off-screen

## Best Practices

### Content Writing

- ✅ Use friendly, conversational tone
- ✅ Keep titles under 40 characters
- ✅ Keep content under 150 characters
- ✅ Use action-oriented language
- ✅ Add emojis for visual interest (optional)
- ❌ Don't use technical jargon
- ❌ Don't write long paragraphs
- ❌ Don't use all caps or excessive punctuation

### Step Ordering

1. Start with welcome/overview
2. Highlight primary actions (create, search)
3. Show navigation elements
4. Introduce settings/customization
5. End with completion message

### Placement Strategy

- Use `'bottom'` for navbar items
- Use `'top'` for content near page bottom
- Use `'left'` or `'right'` for sidebar items
- Consider element position and avoid overlaps

### Z-Index Hierarchy

Current z-index stack (from lowest to highest):

- Page content: default (z-index: auto)
- Navbar: 50
- Tour overlay: 9998
- Spotlight border: 9999
- Spotlighted element: 9999
- Tour tooltip: 10000

## API Reference

### TourContext Methods

```typescript
const {
  isTourActive, // boolean - Is tour currently running
  hasCompletedTour, // boolean - Has user completed tour before
  isMobile, // boolean - Is viewport mobile size
  startTour, // () => void - Start/restart tour
  completeTour, // () => void - Mark tour as complete
  skipTour, // () => void - Skip tour (marks as complete)
  resetTour, // () => void - Reset and restart tour
} = useTour();
```

### TourStep Interface

```typescript
interface TourStep {
  target: string; // CSS selector or data-tour value
  title: string; // Step title
  content: string; // Step description
  placement?: 'top' | 'bottom' | 'left' | 'right'; // Tooltip position
  disableBeacon?: boolean; // Reserved for future use
}
```

## Troubleshooting

### Issue: Element not highlighting correctly

**Causes:**

- Missing or incorrect `data-tour` attribute
- Element not rendered when tour step loads
- Z-index conflicts

**Solutions:**

1. Verify `data-tour` matches step `target`
2. Ensure element exists in DOM before tour starts
3. Check z-index doesn't exceed 9999

### Issue: Tooltip appears in wrong position

**Causes:**

- Element scrolled out of view
- Navbar overlap
- Viewport too small

**Solutions:**

1. Change `placement` to different side
2. Ensure element is scrolled into view
3. Test on target viewport size

### Issue: Tour doesn't start automatically

**Causes:**

- `hasCompletedTour` is true in localStorage
- Page hasn't finished loading
- `posts.length` is 0

**Solutions:**

1. Clear localStorage: `localStorage.removeItem('stackcircle_tour_completed')`
2. Increase delay in `setTimeout`
3. Check data loading conditions

### Issue: Spotlighted element scrolls behind navbar

**Fixed in current version!** The tour now accounts for navbar height when scrolling.

If you still experience this:

1. Check navbar z-index is 50
2. Verify scroll offset calculation in `GuidedTour.tsx`
3. Ensure navbar is `position: sticky` or `fixed`

## Testing Checklist

Before deploying tour changes:

- [ ] All targeted elements exist and have correct `data-tour` attributes
- [ ] Tour steps appear in logical order
- [ ] Tooltips position correctly on all placements
- [ ] Spotlight highlights correct elements
- [ ] No elements scroll behind navbar
- [ ] Mobile responsiveness works (filtered steps)
- [ ] Keyboard navigation works (Arrow keys, Escape)
- [ ] Tour completion persists in localStorage
- [ ] Reset tour functionality works
- [ ] Content is clear and concise
- [ ] No console errors during tour

## Example: Adding a "Badges" Tour

```typescript
// 1. Add data-tour to component
<div data-tour="badges-section" className="...">
  <UserBadges badges={badges} />
</div>

// 2. Add step to feedTourSteps
{
  target: 'badges-section',
  title: '🏆 Your Achievements',
  content: 'Earn badges by contributing to the community! Complete challenges to unlock new badges.',
  placement: 'left',
}

// 3. If on sidebar (hidden on mobile), filter it
export function getFilteredTourSteps(steps: TourStep[], isMobile: boolean): TourStep[] {
  if (!isMobile) return steps;
  return steps.filter((step) => {
    if (step.target === 'trending-sidebar') return false;
    if (step.target === 'badges-section') return false; // Add this
    return true;
  });
}
```

## Adding More Pages to the Tour

Want to extend the tour beyond feed and create-post? Here's the complete process:

### Step 1: Create Tour Steps for New Page

In `lib/constants/tour.ts`, add a new steps array:

```typescript
export const myNewPageTourSteps: TourStep[] = [
  {
    target: 'new-feature-1',
    title: '🎯 Feature Title',
    content: 'Description of this feature and how to use it.',
    placement: 'bottom',
  },
  {
    target: 'new-feature-2',
    title: '⚡ Another Feature',
    content: 'More helpful information for the user.',
    placement: 'right',
  },
  // ... more steps
];
```

### Step 2: Update Previous Page's Complete Handler

Modify the page that comes BEFORE your new page. Change `onComplete` handler:

```typescript
// In create-post/page.tsx (or wherever tour should navigate FROM)
const handleTourComplete = () => {
  continueTour();  // Don't call completeTour() yet!
  router.push('/my-new-page');  // Navigate to your page
};

<GuidedTour
  steps={createPostTourSteps}
  isActive={isTourActive}
  onComplete={handleTourComplete}  // Use custom handler
  onSkip={skipTour}
/>
```

### Step 3: Add Tour Support to New Page

```typescript
// In app/(authenticated)/my-new-page/page.tsx
'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { GuidedTour } from '@/components/feed/GuidedTour';
import { myNewPageTourSteps } from '@/lib/constants/tour';
import { useTour } from '@/hooks';

export default function MyNewPage() {
  const router = useRouter();
  const { isTourActive, completeTour, skipTour, checkAndStartTour } = useTour();
  
  // Check if tour should auto-start when arriving from previous page
  useEffect(() => {
    checkAndStartTour();
  }, [checkAndStartTour]);
  
  return (
    <>
      {/* Page content with data-tour attributes */}
      <div data-tour="new-feature-1">
        {/* Feature 1 */}
      </div>
      
      <div data-tour="new-feature-2">
        {/* Feature 2 */}
      </div>
      
      {/* Guided Tour */}
      <GuidedTour
        steps={myNewPageTourSteps}
        isActive={isTourActive}
        onComplete={completeTour}  // Final page calls completeTour
        onSkip={skipTour}
      />
    </>
  );
}
```

### Step 4: Add data-tour Attributes

Add `data-tour` attributes to all elements you want to highlight:

```tsx
<Button data-tour="submit-button">Submit</Button>
<Input data-tour="name-input" placeholder="Name" />
<Card data-tour="results-panel">Results</Card>
```

### Step 5: Test Complete Flow

1. Clear browser storage:
   ```javascript
   localStorage.removeItem('stackcircle_tour_completed');
   sessionStorage.clear();
   ```

2. Start from the beginning (feed page)

3. Complete all steps and verify:
   - ✅ Each page auto-starts when navigating
   - ✅ All elements highlight correctly
   - ✅ Smooth transitions between pages
   - ✅ Final page marks tour as complete

### Multi-Page Tour Diagram

```
Feed Page (11 steps)
        ↓ continueTour() + router.push()
Create Post Page (9 steps)
        ↓ continueTour() + router.push()
Your New Page (X steps)
        ↓ completeTour()
✅ Tour Complete!
```

## Future Enhancements

Potential improvements for the tour system:

1. **Multi-page Tours**: Guide users across different pages
2. **Interactive Steps**: Require user interaction before proceeding
3. **Step Branching**: Different paths based on user role/preferences
4. **Analytics**: Track tour completion rates and drop-off points
5. **Animated Arrows**: Visual pointers for better guidance
6. **Video Integration**: Embed short demo videos in steps
7. **Tooltips Library**: Consider using react-joyride or similar for richer features
