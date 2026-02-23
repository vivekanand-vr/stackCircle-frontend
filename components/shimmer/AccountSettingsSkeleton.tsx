/**
 * Account Settings Skeleton Component
 *
 * Loading state for AccountSettings component
 */

'use client';

import React from 'react';

export default function AccountSettingsSkeleton() {
  return (
    <div className="card bg-base-200 shadow-xl border border-base-300 rounded-2xl">
      <div className="card-body p-4 sm:p-6 animate-pulse">
        {/* Header Skeleton */}
        <div className="flex items-center gap-2 mb-3 sm:mb-4">
          <div className="w-5 h-5 sm:w-6 sm:h-6 bg-base-300 rounded"></div>
          <div className="h-6 sm:h-7 bg-base-300 rounded w-48"></div>
        </div>

        {/* Settings Options Skeleton */}
        <div className="space-y-2">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="flex items-start gap-3 p-3 border border-base-300 rounded-lg"
            >
              {/* Icon */}
              <div className="w-5 h-5 bg-base-300 rounded shrink-0"></div>

              {/* Content */}
              <div className="flex flex-col gap-2 flex-1">
                {/* Label */}
                <div className="h-4 sm:h-5 bg-base-300 rounded w-32 sm:w-40"></div>
                {/* Description */}
                <div className="h-3 bg-base-300 rounded w-48 sm:w-56"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
