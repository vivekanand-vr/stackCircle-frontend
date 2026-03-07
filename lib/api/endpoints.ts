/**
 * API Endpoints Configuration
 * 
 * Centralized definition of all API endpoints used in the application
 */

export const API_ENDPOINTS = {
  // Authentication
  AUTH: {
    REGISTER: '/auth/register',
    LOGIN: '/auth/login',
    LOGOUT: '/auth/logout',
    REFRESH: '/auth/refresh',
    VERIFY_EMAIL: '/auth/verify-email',
    RESEND_VERIFICATION: '/auth/resend-verification',
    FORGOT_PASSWORD: '/auth/forgot-password',
    RESET_PASSWORD: '/auth/reset-password',
    UPDATE_PASSWORD: '/auth/update-password',
    OAUTH: {
      GOOGLE: '/auth/oauth/google',
      GITHUB: '/auth/oauth/github',
      CALLBACK: '/auth/oauth/callback',
    },
  },

  // Users
  USERS: {
    BASE: '/users',
    BY_ID: (id: string) => `/users/${id}`,
    BY_USERNAME: (username: string) => `/users/username/${username}`,
    PROFILE_IMAGE: (id: string) => `/users/${id}/profile-image`,
    FOLLOW: (id: string) => `/users/${id}/follow`,
    FOLLOW_NOTIFICATIONS: (id: string) => `/users/${id}/follow/notifications`,
    IS_FOLLOWING: (id: string) => `/users/${id}/is-following`,
    FOLLOWERS: (id: string) => `/users/${id}/followers`,
    FOLLOWING: (id: string) => `/users/${id}/following`,
    STATS: (id: string) => `/users/${id}/stats`,
    BOOKMARKS: '/users/me/bookmarks',
    MENTION_SEARCH: '/users/search/mention',
    MY_BADGES: '/users/my-badges',
  },

  // Posts
  POSTS: {
    BASE: '/posts',
    BY_ID: (id: string) => `/posts/${id}`,
    BY_SLUG: (slug: string) => `/posts/slug/${slug}`,
    TOP_LIKED: '/posts/top-liked',
    MY_POSTS: '/posts/my-posts',
    REACTIONS: (id: string) => `/posts/${id}/reactions`,
    BOOKMARK: (id: string) => `/posts/${id}/bookmark`,
    BOOKMARK_STATUS: (id: string) => `/posts/${id}/bookmark/status`,
    BOOKMARKS: '/posts/bookmarks',
  },

  // Comments
  COMMENTS: {
    BASE: '/comments',
    BY_ID: (id: string) => `/comments/${id}`,
    BY_POST: (postId: string) => `/comments/post/${postId}`,
    REACTIONS: (id: string) => `/comments/${id}/reactions`,
  },

  // Reactions
  REACTIONS: {
    POST: (postId: string) => `/reactions/post/${postId}`,
    COMMENT: (commentId: string) => `/reactions/comment/${commentId}`,
    COMMENT_ADD: (commentId: string) => `/reactions/comment/${commentId}`,
    COMMENT_REMOVE: (commentId: string) => `/reactions/comment/${commentId}`,
  },

  // Tags
  TAGS: {
    BASE: '/tags',
    BY_ID: (id: string) => `/tags/${id}`,
    POPULAR: '/tags/popular',
    SEARCH: '/tags/search',
  },

  // Categories
  CATEGORIES: {
    BASE: '/categories',
    BY_ID: (id: string) => `/categories/${id}`,
  },

  // Uploads
  UPLOADS: {
    ATTACHMENT: '/uploads/attachment',
    ATTACHMENTS: '/uploads/attachments',
    DELETE: '/uploads',
  },

  // Badges
  BADGES: {
    BASE: '/badges',
    BY_ID: (id: string) => `/badges/${id}`,
    AWARD: (badgeId: string) => `/badges/${badgeId}/award`,
    HARD_DELETE: (id: string) => `/badges/${id}/hard`,
    USER_BADGES: (userId: string) => `/users/${userId}/badges`,
    ICON: '/badges/icon',
  },

  // Reports
  REPORTS: {
    BASE: '/reports',
    BY_ID: (id: string) => `/reports/${id}`,
    POST: (postId: string) => `/reports/posts/${postId}`,
    COMMENT: (commentId: string) => `/reports/comments/${commentId}`,
    STATUS: (id: string) => `/reports/${id}/status`,
    STATISTICS: '/reports/statistics',
  },

  // Notifications
  NOTIFICATIONS: {
    BASE: '/notifications',
    BY_ID: (id: string) => `/notifications/${id}`,
    READ: (id: string) => `/notifications/${id}/read`,
    READ_ALL: '/notifications/read-all',
    UNREAD_COUNT: '/notifications/unread-count',
  },

  // Search
  SEARCH: {
    POSTS: '/search',
    USERS: '/search/users',
    TAGS: '/search/tags',
  },

  // Statistics
  STATS: {
    PLATFORM: '/stats',
    USER: (id: string) => `/stats/user/${id}`,
  },
} as const;
