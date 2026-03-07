/**
 * ReportsStatistics Component
 * Displays report statistics in cards
 */

'use client';

import { AlertTriangle, CheckCircle, Clock, Eye, XCircle } from 'lucide-react';
import ReportsStatsSkeleton from '@/components/shimmer/ReportsStatsSkeleton';
import type { ReportStatistics } from '@/lib/types/report.types';

interface ReportsStatisticsProps {
  statistics: ReportStatistics | null;
  isLoading: boolean;
}

export default function ReportsStatistics({ statistics, isLoading }: ReportsStatisticsProps) {
  if (isLoading) {
    return <ReportsStatsSkeleton />;
  }

  if (!statistics) return null;

  const stats = [
    {
      label: 'Total Reports',
      value: statistics.total,
      icon: AlertTriangle,
      color: 'text-base-content',
      bg: 'bg-base-content/10',
    },
    {
      label: 'Pending',
      value: statistics.byStatus.pending,
      icon: Clock,
      color: 'text-warning',
      bg: 'bg-warning/10',
    },
    {
      label: 'Reviewing',
      value: statistics.byStatus.reviewing,
      icon: Eye,
      color: 'text-info',
      bg: 'bg-info/10',
    },
    {
      label: 'Resolved',
      value: statistics.byStatus.resolved,
      icon: CheckCircle,
      color: 'text-success',
      bg: 'bg-success/10',
    },
    {
      label: 'Dismissed',
      value: statistics.byStatus.dismissed,
      icon: XCircle,
      color: 'text-base-content/60',
      bg: 'bg-base-300',
    },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-6">
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <div
            key={stat.label}
            className="card bg-base-200 border border-base-300 rounded-lg p-3 lg:p-4 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="text-2xl lg:text-3xl font-semibold text-base-content">
                {stat.value}
              </div>
              <div className={`w-10 h-10 rounded-md ${stat.bg} flex items-center justify-center`}>
                <Icon className={`w-5 h-5 ${stat.color}`} />
              </div>
            </div>
            <div className="text-sm text-base-content/70 font-medium truncate">{stat.label}</div>
          </div>
        );
      })}
    </div>
  );
}
