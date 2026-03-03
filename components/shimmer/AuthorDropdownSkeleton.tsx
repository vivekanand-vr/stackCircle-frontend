/**
 * AuthorDropdownSkeleton Component
 * Shimmer loading state for author dropdown items
 */

'use client';

export default function AuthorDropdownSkeleton({ count = 5 }: { count?: number }) {
  return (
    <>
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="w-full flex items-center gap-2 px-4 py-2.5 animate-pulse">
          <div className="w-3.5 h-3.5 bg-base-300 rounded shrink-0"></div>
          <div className="flex items-center gap-2 flex-1">
            <div className="h-4 bg-base-300 rounded w-28"></div>
            <div className="h-3 bg-base-300 rounded w-32"></div>
          </div>
        </div>
      ))}
    </>
  );
}
