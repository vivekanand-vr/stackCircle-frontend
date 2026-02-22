'use client';

import { LucideIcon, Settings } from 'lucide-react';

export interface SettingOption {
  id: string;
  label: string;
  icon: LucideIcon;
  description?: string;
}

export interface AccountSettingsProps {
  settings: SettingOption[];
  onSettingClick?: (settingId: string) => void;
}

function AccountSettings({ settings, onSettingClick }: AccountSettingsProps) {
  return (
    <div className="card bg-base-200 shadow-xl border border-base-300">
      <div className="card-body p-4 sm:p-6">
        <h2 className="flex items-center gap-2 text-xl sm:text-2xl font-bold text-base-content mb-3 sm:mb-4">
          <Settings className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
          Account Settings
        </h2>
        <div className="space-y-2">
          {settings.map((setting) => {
            const Icon = setting.icon;
            return (
              <button
                key={setting.id}
                onClick={() => onSettingClick?.(setting.id)}
                className="btn btn-ghost justify-start w-full gap-3 hover:bg-base-300 border border-transparent hover:border-base-300 text-left"
              >
                <Icon className="w-5 h-5 text-primary shrink-0" />
                <div className="flex flex-col items-start flex-1 min-w-0">
                  <span className="text-sm sm:text-base font-medium text-base-content">
                    {setting.label}
                  </span>
                  {setting.description && (
                    <span className="text-xs text-base-content/60 truncate w-full">
                      {setting.description}
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default AccountSettings;
