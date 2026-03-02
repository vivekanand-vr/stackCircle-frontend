/**
 * Badge-related TypeScript Types
 */

export enum BadgeTier {
  BRONZE = 'BRONZE',
  SILVER = 'SILVER',
  GOLD = 'GOLD',
  PLATINUM = 'PLATINUM',
}

export type BadgeRequirementType = 'posts' | 'reputation' | 'likes' | 'followers';

export interface BadgeRequirement {
  type: BadgeRequirementType;
  count: number;
}

export interface Badge {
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

export interface UserBadge extends Badge {
  earnedAt: string;
}

export interface CreateBadgeData {
  name: string;
  description: string;
  icon?: string;
  tier: BadgeTier;
  requirement: BadgeRequirement;
}

export interface UpdateBadgeData {
  name?: string;
  description?: string;
  icon?: string | null;
  tier?: BadgeTier;
  requirement?: BadgeRequirement;
  isActive?: boolean;
}

export interface BadgeFilters {
  tier?: BadgeTier;
  isActive?: boolean;
  search?: string;
}

export interface AwardBadgeData {
  userId: string;
}
