/**
 * ReportsStatsSkeleton Component
 * Shimmer loading state for ReportsStatistics cards
 */

'use client';

export default function ReportsStatsSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 mb-6">
      {Array.from({ length: 5 }).map((_, index) => (
        <div
          key={index}
          className="card bg-base-200 border border-base-300 rounded-lg p-3 animate-pulse"
        >
          <div className="flex items-center justify-between mb-2">
            <div className="h-6 w-16 bg-base-300 rounded" />
            <div className="w-8 h-8 bg-base-300 rounded-md" />
          </div>
          <div className="h-3 w-20 bg-base-300 rounded" />
        </div>
      ))}
    </div>
  );
}
