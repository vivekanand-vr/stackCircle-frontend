/**
 * ReportsStatistics Component
 * Displays report statistics in cards
 */

'use client';

import { AlertTriangle, Clock, Eye, CheckCircle, XCircle } from 'lucide-react';
import type { ReportStatistics } from '@/lib/types/report.types';

interface ReportsStatisticsProps {
  statistics: ReportStatistics | null;
  isLoading: boolean;
}

export default function ReportsStatistics({ statistics, isLoading }: ReportsStatisticsProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="card bg-base-200 p-4 rounded-xl animate-pulse">
            <div className="h-8 w-8 bg-base-300 rounded mb-2" />
            <div className="h-6 bg-base-300 rounded mb-2" />
            <div className="h-4 bg-base-300 rounded w-20" />
          </div>
        ))}
      </div>
    );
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
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <div
            key={stat.label}
            className="card bg-base-200 border border-base-300 rounded-xl p-4 hover:shadow-lg transition-shadow"
          >
            <div
              className={`w-10 h-10 rounded-lg ${stat.bg} flex items-center justify-center mb-3`}
            >
              <Icon className={`w-5 h-5 ${stat.color}`} />
            </div>
            <div className="text-2xl font-bold text-base-content mb-1">{stat.value}</div>
            <div className="text-sm text-base-content/60">{stat.label}</div>
          </div>
        );
      })}
    </div>
  );
}
