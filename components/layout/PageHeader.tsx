/**
 * PageHeader Component
 * Flexible header section with title, subtitle, optional back navigation, and custom actions
 */

'use client';

import { useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  backTitle?: string; // If provided, shows back navigation button
  children?: React.ReactNode; // Custom buttons or actions
}

export default function PageHeader({ title, subtitle, backTitle, children }: PageHeaderProps) {
  const router = useRouter();

  return (
    <div className="space-y-3">
      {/* Back Navigation */}
      {backTitle && (
        <Button
          onClick={() => router.back()}
          variant="ghost"
          size="sm"
          className="gap-2 -ml-2"
          iconLeft={<ArrowLeft className="w-4 h-4" />}
        >
          {backTitle}
        </Button>
      )}

      {/* Title and Actions */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <h1 className="text-2xl sm:text-3xl font-bold text-base-content mb-1">{title}</h1>
          {subtitle && <p className="text-sm text-base-content/60">{subtitle}</p>}
        </div>
        {children && <div className="flex items-center gap-2">{children}</div>}
      </div>
    </div>
  );
}
