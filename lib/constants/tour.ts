import { TourStep } from '@/components/feed/GuidedTour';

/**
 * Feed page tour steps
 * 
 * HOW TO ADD NEW TOUR STEPS:
 * --------------------------- 
 * 1. Add a `data-tour="unique-id"` attribute to the target element in your JSX
 *    Example: <div data-tour="my-new-feature">...</div>
 * 
 * 2. Add a new step object to the `feedTourSteps` array below with:
 *    - target: The data-tour ID (or CSS selector as fallback)
 *    - title: Short catchy title with emoji (optional)
 *    - content: Brief description of the feature
 *    - placement: 'top' | 'bottom' | 'left' | 'right' (where tooltip appears)
 * 
 * 3. For mobile-hidden elements (like sidebar), add them to the filter in
 *    lib/utils/helpers.ts > getFilteredTourSteps()
 * 
 * 4. Test on both mobile and desktop to ensure proper positioning
 * 
 * TIPS:
 * - Use descriptive IDs that match the feature name
 * - Keep content concise (2-3 sentences max)
 * - Order steps in a logical flow for first-time users
 * - Use placement to avoid overlapping with fixed elements (navbar, etc.)
 */
export const feedTourSteps: TourStep[] = [
  {
    target: 'page-header',
    title: '👋 Welcome to StackCircle!',
    content:
      "You're now part of our developer community! Let's take a quick tour to help you get started with all the amazing features.",
    placement: 'bottom',
  },
  {
    target: 'create-post-button',
    title: '🗒️ Create Your First Post',
    content:
      'Share your ideas, questions, or tutorials with the community. Click here anytime to create a new post.',
    placement: 'bottom',
  },
  {
    target: 'search-filter',
    title: '🔍 Search & Filter',
    content:
      'Find exactly what you\'re looking for! Use the search bar to find posts, or filter by "For You", "Popular", "Recent", or "Trending".',
    placement: 'bottom',
  },
  {
    target: 'posts-feed',
    title: '📰 Your Feed',
    content:
      'This is where all the magic happens! Browse posts from the community, like them, comment, and engage with other developers.',
    placement: 'top',
  },
  {
    target: 'user-badges',
    title: '🏅 Your Badges',
    content:
      'Show off your achievements! Earn badges for your contributions and milestones within the community.',
    placement: 'left',
  },
  {
    target: 'top-posts',
    title: '🔥 Trending Posts',
    content:
      "Check out what's hot! These are the top posts getting the most love from the community right now.",
    placement: 'left',
  },
  {
    target: 'users-button',
    title: '👥 Discover Users',
    content:
      'Explore other developers in the community! Find interesting people to follow and connect with.',
    placement: 'bottom',
  },
  {
    target: 'notifications-button',
    title: '🔔 Stay Updated',
    content:
      'Get notified when someone likes your posts, comments, or mentions you. Never miss important updates!',
    placement: 'bottom',
  },
  {
    target: 'theme-toggle',
    title: '🌓 Theme Toggle',
    content:
      'Prefer dark mode or light mode? Switch between themes anytime to match your preference.',
    placement: 'bottom',
  },
  {
    target: 'theme-customizer',
    title: '🎨 Customize Your Theme',
    content:
      'Make StackCircle truly yours! Customize the theme colors to match your style and make your experience unique.',
    placement: 'bottom',
  },
  {
    target: 'profile-dropdown',
    title: '👤 Your Profile',
    content:
      'Access your profile, view your posts, manage settings, and sign out from here. Make it yours!',
    placement: 'bottom',
  },
  {
    target: 'page-header',
    title: "⭐ You're All Set!",
    content:
      "You've completed the tour! Start exploring, create your first post, and join the conversation. Welcome aboard!",
    placement: 'bottom',
  },
];
