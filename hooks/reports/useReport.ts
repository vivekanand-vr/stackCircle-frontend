/**
 * useReport Hook
 * Handles reporting posts and comments
 */

import { useState } from 'react';
import { ReportService } from '@/lib/api/services/report.service';
import { toast } from '@/lib/utils/toast';
import type { CreateReportData, ReportType } from '@/lib/types/report.types';

interface UseReportParams {
  postId?: string;
  commentId?: string;
  onSuccess?: () => void;
}

interface UseReportReturn {
  isModalOpen: boolean;
  isSubmitting: boolean;
  error: string | null;
  openModal: () => void;
  closeModal: () => void;
  submitReport: (data: CreateReportData) => Promise<void>;
}

export function useReport({ postId, commentId, onSuccess }: UseReportParams): UseReportReturn {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const openModal = () => {
    setIsModalOpen(true);
    setError(null);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setError(null);
  };

  const submitReport = async (data: CreateReportData) => {
    if (!postId && !commentId) {
      setError('Invalid report target');
      return;
    }

    try {
      setIsSubmitting(true);
      setError(null);

      if (postId) {
        await ReportService.reportPost(postId, data);
        toast.success('Report submitted', 'Thank you for reporting this post');
      } else if (commentId) {
        await ReportService.reportComment(commentId, data);
        toast.success('Report submitted', 'Thank you for reporting this comment');
      }

      closeModal();
      onSuccess?.();
    } catch (err) {
      console.error('Failed to submit report:', err);
      const errorMessage = err instanceof Error ? err.message : 'Failed to submit report';
      setError(errorMessage);

      // Check for duplicate report error
      if (errorMessage.includes('already reported') || errorMessage.includes('duplicate')) {
        toast.error('Already reported', 'You have already reported this content');
      } else {
        toast.error('Report failed', errorMessage);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    isModalOpen,
    isSubmitting,
    error,
    openModal,
    closeModal,
    submitReport,
  };
}
