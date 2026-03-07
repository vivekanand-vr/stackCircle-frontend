/**
 * ReportsTableSkeleton Component
 * Shimmer loading state for ReportsTable component
 */

'use client';

export default function ReportsTableSkeleton() {
  return (
    <>
      {/* Desktop Skeleton */}
      <div className="hidden lg:block card bg-base-200 border border-base-300 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="table table-fixed w-full">
            <colgroup>
              <col className="w-28" />
              <col className="w-auto" />
              <col className="w-40" />
              <col className="w-32" />
              <col className="w-44" />
              <col className="w-20" />
            </colgroup>
            <thead className="bg-base-300">
              <tr>
                <th className="text-base-content font-semibold px-4 py-3">Type</th>
                <th className="text-base-content font-semibold px-4 py-3">Content</th>
                <th className="text-base-content font-semibold px-4 py-3">Reporter</th>
                <th className="text-base-content font-semibold px-4 py-3">Status</th>
                <th className="text-base-content font-semibold px-4 py-3">Date</th>
                <th className="text-base-content font-semibold px-4 py-3 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {Array.from({ length: 5 }).map((_, i) => (
                <tr key={i} className="border-b border-base-300 animate-pulse">
                  <td className="px-4 py-3">
                    <div className="h-5 w-20 bg-base-300 rounded"></div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="space-y-2">
                      <div className="h-4 w-full bg-base-300 rounded"></div>
                      <div className="h-3 w-24 bg-base-300 rounded"></div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="h-4 w-28 bg-base-300 rounded"></div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="h-5 w-20 bg-base-300 rounded"></div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="h-4 w-32 bg-base-300 rounded"></div>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <div className="h-8 w-8 bg-base-300 rounded-full mx-auto"></div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile Skeleton */}
      <div className="lg:hidden space-y-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="card bg-base-200 border border-base-300 rounded-xl p-4 animate-pulse">
            <div className="flex items-start justify-between mb-3">
              <div className="flex gap-2">
                <div className="h-5 w-16 bg-base-300 rounded"></div>
                <div className="h-5 w-20 bg-base-300 rounded"></div>
              </div>
              <div className="h-8 w-8 bg-base-300 rounded-full"></div>
            </div>

            <div className="space-y-3">
              <div className="space-y-2">
                <div className="h-4 w-full bg-base-300 rounded"></div>
                <div className="h-4 w-3/4 bg-base-300 rounded"></div>
              </div>

              <div className="h-3 w-32 bg-base-300 rounded"></div>

              <div className="h-3 w-24 bg-base-300 rounded"></div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
