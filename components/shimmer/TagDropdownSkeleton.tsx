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
          <div className="h-5 bg-base-300 rounded w-64 md:w-80"></div>
        </div>
      ))}
    </>
  );
}
