/**
 * TagDropdownSkeleton Component
 * Shimmer loading state for tag dropdown items
 */

'use client';

export default function TagDropdownSkeleton({ count = 5 }: { count?: number }) {
  return (
    <>
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="w-full flex items-center justify-between px-4 py-2.5 animate-pulse"
        >
          <div className="flex items-center gap-2 flex-1">
            <div className="h-4 bg-base-300 rounded w-24"></div>
            <div className="h-3 bg-base-300 rounded w-10"></div>
          </div>
          <div className="w-4 h-4 bg-base-300 rounded"></div>
        </div>
      ))}
    </>
  );
}
