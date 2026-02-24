/**
 * Comment dropdown menu component for comment actions (edit/delete/report)
 */

'use client';

import { Button } from '@/components/ui/Button';
import { Edit, Trash2, Flag } from 'lucide-react';

interface CommentDropdownProps {
  isOpen: boolean;
  onClose: () => void;
  onEdit: () => void;
  onDelete: () => void;
  onReport: () => void;
  isOwnComment?: boolean;
}

export function CommentDropdown({
  isOpen,
  onClose,
  onEdit,
  onDelete,
  onReport,
  isOwnComment = false,
}: CommentDropdownProps) {
  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 z-10" onClick={onClose} aria-hidden="true" />

      {/* Dropdown Menu */}
      <div
        className="absolute right-0 mt-2 w-48 bg-base-200 border border-base-300 rounded-lg shadow-xl overflow-hidden z-20"
        role="menu"
        aria-label="Comment actions menu"
      >
        <div className="py-1">
          {isOwnComment && (
            <>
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
                Edit Comment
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
                Delete Comment
              </Button>
            </>
          )}
          {!isOwnComment && (
            <Button
              variant="ghost"
              size="md"
              className="w-full justify-start px-4 py-2.5 text-sm text-warning hover:bg-warning/10"
              iconLeft={<Flag className="h-4 w-4" />}
              onClick={() => {
                onReport();
                onClose();
              }}
            >
              Report Comment
            </Button>
          )}
        </div>
      </div>
    </>
  );
}
