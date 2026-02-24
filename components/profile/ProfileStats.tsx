'use client';

import { LucideIcon } from 'lucide-react';

export interface StatCard {
  id: string;
  label: string;
  value: number;
  description: string;
  icon: LucideIcon;
  colorClass: 'primary' | 'secondary' | 'accent';
  onClick?: () => void;
}

export interface ProfileStatsProps {
  stats: StatCard[];
}

function ProfileStatsGrid({ stats }: ProfileStatsProps) {
  const getColorClasses = (colorClass: 'primary' | 'secondary' | 'accent') => {
    const colorMap = {
      primary: {
        text: 'text-primary',
        bg: 'bg-primary/10',
        gradient: 'from-primary/50 to-primary',
      },
      secondary: {
        text: 'text-secondary',
        bg: 'bg-secondary/10',
        gradient: 'from-secondary/50 to-secondary',
      },
      accent: {
        text: 'text-accent',
        bg: 'bg-accent/10',
        gradient: 'from-accent/50 to-accent',
      },
    };
    return colorMap[colorClass];
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
      {stats.map((stat) => {
        const Icon = stat.icon;
        const colors = getColorClasses(stat.colorClass);
        return (
          <div
            key={stat.id}
            onClick={stat.onClick}
            className={`relative overflow-hidden bg-base-200 rounded-xl shadow-lg border border-base-300 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group ${
              stat.onClick ? 'cursor-pointer' : ''
            }`}
          >
            <div className="p-4 sm:p-5 lg:p-6">
              {/* Icon and Value Row */}
              <div className="flex items-start justify-between mb-3 sm:mb-4">
                <div className="flex-1">
                  <p className="text-xs sm:text-sm font-semibold text-base-content/60 uppercase tracking-wide mb-1 sm:mb-2">
                    {stat.label}
                  </p>
                  <p
                    className={`text-3xl sm:text-4xl lg:text-5xl font-bold ${colors.text} transition-transform group-hover:scale-105`}
                  >
                    {stat.value.toLocaleString()}
                  </p>
                </div>
                <div
                  className={`p-2 sm:p-3 rounded-xl ${colors.bg} group-hover:scale-110 transition-transform`}
                >
                  <Icon className={`w-5 h-5 sm:w-6 sm:h-6 lg:w-7 lg:h-7 ${colors.text}`} />
                </div>
              </div>

              {/* Description */}
              <p className="text-xs sm:text-sm text-base-content/50 font-medium">
                {stat.description}
              </p>
            </div>

            {/* Decorative gradient bar */}
            <div
              className={`absolute bottom-0 left-0 right-0 h-1 bg-linear-to-r ${colors.gradient} opacity-80 group-hover:opacity-100 transition-opacity`}
            ></div>
          </div>
        );
      })}
    </div>
  );
}

export default ProfileStatsGrid;
