/**
 * Post dropdown menu component for post actions (edit/delete)
 */

'use client';

import { Button } from '@/components/ui/Button';
import { Edit, Trash2 } from 'lucide-react';

interface PostDropdownProps {
  isOpen: boolean;
  onClose: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

export function PostDropdown({ isOpen, onClose, onEdit, onDelete }: PostDropdownProps) {
  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 z-10" onClick={onClose} aria-hidden="true" />

      {/* Dropdown Menu */}
      <div
        className="absolute right-0 mt-2 w-48 bg-base-200 border border-base-300 rounded-lg shadow-xl overflow-hidden z-20"
        role="menu"
        aria-label="Post actions menu"
      >
        <div className="py-1">
          <Button
            variant="ghost"
            size="md"
            className="w-full justify-start px-4 py-2.5 text-sm text-base-content hover:bg-base-300"
            iconLeft={<Edit className="h-4 w-4 text-base-content/70" />}
            onClick={() => {
              onEdit();
              onClose();
            }}
          >
            Edit Post
          </Button>
          <Button
            variant="ghost"
            size="md"
            className="w-full justify-start px-4 py-2.5 text-sm text-error hover:bg-error/10"
            iconLeft={<Trash2 className="h-4 w-4" />}
            onClick={() => {
              onDelete();
              onClose();
            }}
          >
            Delete Post
          </Button>
        </div>
      </div>
    </>
  );
}
