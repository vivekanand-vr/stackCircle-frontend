/**
 * Profile Card Skeleton Component
 *
 * Loading state for ProfileCard component
 */

'use client';

import React from 'react';

export default function ProfileCardSkeleton() {
  return (
    <div className="card bg-base-200 shadow-xl mb-6 sm:mb-8 border border-base-300 rounded-2xl">
      <div className="card-body p-4 sm:p-6">
        <div className="flex flex-col gap-6 animate-pulse">
          {/* Top Section: Image and Details */}
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 items-start">
            {/* Profile Image Skeleton */}
            <div className="avatar mx-auto sm:mx-0 shrink-0">
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-base-300"></div>
            </div>

            {/* User Details Skeleton */}
            <div className="flex-1 text-center sm:text-left min-w-0 w-full">
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 sm:justify-between">
                <div className="flex flex-col items-center sm:items-start gap-2 flex-1">
                  {/* Name */}
                  <div className="h-6 sm:h-7 bg-base-300 rounded w-40 sm:w-48"></div>
                  {/* Username and Reputation */}
                  <div className="flex items-center gap-2">
                    <div className="h-4 sm:h-5 bg-base-300 rounded w-24"></div>
                    <div className="h-4 bg-base-300 rounded w-20"></div>
                  </div>
                </div>
                {/* Edit Button - Desktop */}
                <div className="hidden sm:block h-9 bg-base-300 rounded w-32"></div>
              </div>

              {/* Primary Info Grid Skeleton */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-3">
                {/* Email */}
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-base-300 rounded shrink-0"></div>
                  <div className="h-4 bg-base-300 rounded flex-1"></div>
                </div>
                {/* Job */}
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-base-300 rounded shrink-0"></div>
                  <div className="h-4 bg-base-300 rounded flex-1"></div>
                </div>
                {/* Location */}
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-base-300 rounded shrink-0"></div>
                  <div className="h-4 bg-base-300 rounded flex-1"></div>
                </div>
                {/* Skills */}
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-base-300 rounded shrink-0"></div>
                  <div className="flex flex-wrap gap-1.5 flex-1">
                    <div className="h-5 bg-base-300 rounded-full w-16"></div>
                    <div className="h-5 bg-base-300 rounded-full w-20"></div>
                    <div className="h-5 bg-base-300 rounded-full w-14"></div>
                  </div>
                </div>
              </div>

              {/* Bio Skeleton */}
              <div className="mt-3 border-l-2 border-base-300 pl-3 space-y-2">
                <div className="h-3 sm:h-4 bg-base-300 rounded w-full"></div>
                <div className="h-3 sm:h-4 bg-base-300 rounded w-3/4"></div>
              </div>
            </div>
          </div>

          {/* Social Links Skeleton */}
          <div className="pt-4 border-t border-base-300">
            <div className="flex justify-start sm:justify-center">
              <div className="flex flex-wrap gap-2 sm:gap-3">
                <div className="h-8 sm:h-9 bg-base-300 rounded-lg w-28 sm:w-32"></div>
                <div className="h-8 sm:h-9 bg-base-300 rounded-lg w-24 sm:w-28"></div>
                <div className="h-8 sm:h-9 bg-base-300 rounded-lg w-24 sm:w-28"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Profile Stats Skeleton */}
      <div className="mb-6 sm:mb-8 p-4 sm:p-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 animate-pulse">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="relative overflow-hidden bg-base-200 rounded-xl shadow-lg border border-base-300"
            >
              <div className="p-4 sm:p-5 lg:p-6">
                <div className="flex items-start justify-between mb-3 sm:mb-4">
                  <div className="flex-1 space-y-2 sm:space-y-3">
                    {/* Label */}
                    <div className="h-3 sm:h-4 bg-base-300 rounded w-16"></div>
                    {/* Value */}
                    <div className="h-8 sm:h-10 lg:h-12 bg-base-300 rounded w-20 sm:w-24"></div>
                  </div>
                  {/* Icon */}
                  <div className="p-2 sm:p-3 rounded-xl bg-base-300 w-9 h-9 sm:w-12 sm:h-12 lg:w-14 lg:h-14"></div>
                </div>
                {/* Description */}
                <div className="h-3 sm:h-4 bg-base-300 rounded w-32"></div>
              </div>
              {/* Bottom gradient bar */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-base-300"></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
