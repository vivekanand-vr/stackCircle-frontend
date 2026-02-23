/**
 * Profile Stats Grid Skeleton Component
 *
 * Loading state for ProfileStatsGrid component
 */

'use client';

import React from 'react';

export default function ProfileStatsGridSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 animate-pulse">
      {[1, 2, 3].map((item) => (
        <div
          key={item}
          className="relative overflow-hidden bg-base-200 rounded-xl shadow-lg border border-base-300"
        >
          <div className="p-4 sm:p-5 lg:p-6">
            {/* Icon and Value Row */}
            <div className="flex items-start justify-between mb-3 sm:mb-4">
              <div className="flex-1 space-y-2 sm:space-y-3">
                {/* Label */}
                <div className="h-3 sm:h-4 bg-base-300 rounded w-16"></div>
                {/* Value */}
                <div className="h-8 sm:h-10 lg:h-12 bg-base-300 rounded w-20 sm:w-24"></div>
              </div>
              {/* Icon */}
              <div className="p-2 sm:p-3 rounded-xl bg-base-300/50">
                <div className="w-5 h-5 sm:w-6 sm:h-6 lg:w-7 lg:h-7 bg-base-300 rounded"></div>
              </div>
            </div>
            {/* Description */}
            <div className="h-3 sm:h-4 bg-base-300 rounded w-32"></div>
          </div>
          {/* Bottom gradient bar */}
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-base-300"></div>
        </div>
      ))}
    </div>
  );
}
