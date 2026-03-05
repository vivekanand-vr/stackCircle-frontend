/**
 * BadgeIconSkeleton Component
 * Loading skeleton for badge icons
 */

interface BadgeIconSkeletonProps {
  size?: 'sm' | 'md' | 'lg';
}

export default function BadgeIconSkeleton({ size = 'md' }: BadgeIconSkeletonProps) {
  const sizeClasses = {
    sm: 'w-10 h-10',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
  };

  return <div className={`${sizeClasses[size]} rounded-full bg-base-300 animate-pulse`} />;
}
