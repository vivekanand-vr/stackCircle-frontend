import { TourStep } from '@/components/feed/GuidedTour';

/**
 * Feed page tour steps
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
    target: 'trending-sidebar',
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
    target: 'theme-toggle',
    title: '🌓 Theme Toggle',
    content:
      'Prefer dark mode or light mode? Switch between themes anytime to match your preference.',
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
