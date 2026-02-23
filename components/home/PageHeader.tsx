/**
 * PageHeader Component
 * Header section with title, description, and create button
 */

'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { Plus } from 'lucide-react';

interface PageHeaderProps {
  title: string;
  description: string;
  showCreateButton?: boolean;
}

export default function PageHeader({
  title,
  description,
  showCreateButton = false,
}: PageHeaderProps) {
  const router = useRouter();

  return (
    <div className="flex items-center justify-between">
      <div>
        <h1 className="text-2xl font-bold text-base-content mb-1">{title}</h1>
        <p className="text-sm text-base-content/60">{description}</p>
      </div>
      {showCreateButton && (
        <Button onClick={() => router.push('/create-post')} variant="primary" className="gap-2">
          <Plus className="w-5 h-5" />
          <span className="hidden sm:inline">Create Post</span>
          <span className="sm:hidden">New</span>
        </Button>
      )}
    </div>
  );
}
