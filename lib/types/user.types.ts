/**
 * User-related TypeScript Types
 */

export enum UserRole {
  USER = 'USER',
  MODERATOR = 'MODERATOR',
  ADMIN = 'ADMIN',
}

export enum UserStatus {
  ACTIVE = 'ACTIVE',
  SUSPENDED = 'SUSPENDED',
  BANNED = 'BANNED',
  DELETED = 'DELETED',
}

export interface User {
  id: string;
  email?: string;
  username: string;
  firstName: string;
  lastName: string;
  phoneNumber?: string | null;
  profileImage?: string | null;
  bio?: string;
  location?: string;
  website?: string;
  githubProfile?: string;
  linkedinProfile?: string;
  company?: string;
  jobTitle?: string;
  skills?: string[];
  reputation: number;
  role?: UserRole;
  status?: UserStatus;
  isSystem?: boolean; // System user with authority to edit/delete any post or comment
  emailVerified?: boolean;
  phoneVerified?: boolean;
  lastSeenAt?: string;
  createdAt: string;
  updatedAt?: string;
  badges?: UserBadge[];
}

export interface UserBadge {
  userId: string;
  badgeId: string;
  name: string;
  icon: string | null;
  earnedAt: string;
}

export interface UserProfile extends User {
  followerCount: number;
  followingCount: number;
  postCount: number;
  commentCount: number;
  badges?: UserBadge[];
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  tier: BadgeTier;
  earnedAt: string;
}

export enum BadgeTier {
  BRONZE = 'BRONZE',
  SILVER = 'SILVER',
  GOLD = 'GOLD',
  PLATINUM = 'PLATINUM',
}

// Auth Related Types
export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface AuthUser {
  user: User;
  tokens: AuthTokens;
}

export interface LoginCredentials {
  emailOrUsername: string;
  password: string;
  rememberMe?: boolean;
}

export interface RegisterData {
  email: string;
  username: string;
  password: string;
  firstName: string;
  lastName: string;
  phoneNumber?: string;
}

export interface UpdateUserData {
  firstName?: string;
  lastName?: string;
  bio?: string;
  location?: string;
  website?: string;
  githubProfile?: string;
  linkedinProfile?: string;
  company?: string;
  jobTitle?: string;
  skills?: string[];
}

export interface ChangePasswordData {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

export interface ForgotPasswordData {
  email: string;
}

export interface ResetPasswordData {
  token: string;
  password: string;
  confirmPassword: string;
}

// User Statistics
export interface UserStats {
  userId: string;
  postCount: number;
  commentCount: number;
  likeCount: number;
  followerCount: number;
  followingCount: number;
  reputation: number;
  badges: Badge[];
  joinDate: string;
  lastActive: string;
}
