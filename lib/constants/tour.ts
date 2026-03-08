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
    title: '📝 Ready to Create?',
    content:
      "Now that you know your way around, let's create your first post! Click Next to learn how to share your ideas.",
    placement: 'bottom',
  },
];

/**
 * Create Post page tour steps
 */
export const createPostTourSteps: TourStep[] = [
  {
    target: 'post-title',
    title: '✍️ Give it a Title',
    content:
      'Start with a clear, descriptive title. Good titles help others find and understand your post quickly!',
    placement: 'bottom',
  },
  {
    target: 'post-type',
    title: '📋 Choose Post Type',
    content:
      'Select the type of post: Question, Discussion, Tutorial, or Problem. This helps categorize your content.',
    placement: 'bottom',
  },
  {
    target: 'post-tags',
    title: '🏷️ Add Tags',
    content:
      'Tag your post with relevant topics (up to 5). Tags help others discover your content and join the conversation.',
    placement: 'bottom',
  },
  {
    target: 'post-import',
    title: '📂 Import Content',
    content:
      'Have your content ready in Markdown? Use the import feature to quickly populate the editor and save time!',
    placement: 'bottom',
  },
  {
    target: 'post-image-upload',
    title: '🖼️ Add Images',
    content:
      'Upload images to make your post more engaging. You can also paste images directly into the editor!',
    placement: 'bottom',
  },
  {
    target: 'post-help',
    title: '❓ Markdown Help',
    content:
      'Need help with formatting? Click here for a complete Markdown guide with examples and tips.',
    placement: 'bottom',
  },
  {
    target: 'post-editor',
    title: '✨ Write Your Content',
    content:
      'Use the powerful Markdown editor to write your post. Supports formatting, code blocks, images, and more!',
    placement: 'right',
  },
  {
    target: 'post-preview',
    title: '👁️ Live Preview',
    content: 'See exactly how your post will look! The preview updates in real-time as you type.',
    placement: 'left',
  },
  {
    target: 'post-submit',
    title: '🚀 Publish Your Post',
    content:
      "When you're ready, click the Post button to share your content with the community. That's it!",
    placement: 'bottom',
  },
  {
    target: 'post-title',
    title: "🎉 You're All Set!",
    content:
      "You've completed the tour! Feel free to explore, create amazing posts, and engage with the community. Welcome aboard!",
    placement: 'bottom',
  },
];
