/**
 * Empty Component
 * Reusable empty state component with icon, title, and subtitle
 */

'use client';

import { FileText, LucideIcon } from 'lucide-react';

interface EmptyProps {
  title: string;
  subtitle?: string;
  icon?: LucideIcon;
  className?: string;
}

export default function Empty({
  title,
  subtitle,
  icon: Icon = FileText,
  className = '',
}: EmptyProps) {
  return (
    <div
      className={`card bg-base-200 shadow-md border border-base-300 p-8 sm:p-12 rounded-2xl flex-1 flex items-center justify-center min-h-100 ${className}`}
    >
      <div className="flex flex-col items-center justify-center text-center">
        <Icon className="w-12 h-12 sm:w-16 sm:h-16 text-base-content/30 mb-4" strokeWidth={1.5} />
        <p className="text-base-content text-base sm:text-lg font-semibold mb-2">{title}</p>
        {subtitle && <p className="text-base-content/60 text-xs sm:text-sm">{subtitle}</p>}
      </div>
    </div>
  );
}
