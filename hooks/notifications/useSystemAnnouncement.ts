/**
 * useSystemAnnouncement Hook
 * Manages system announcement creation for system users
 */

import { useState, ChangeEvent, FormEvent } from 'react';
import { NotificationService } from '@/lib/api/services/notification.service';
import { toast } from '@/lib/utils/toast';
import { VALIDATION } from '@/config/env';

interface UseSystemAnnouncementReturn {
  // Modal state
  isModalOpen: boolean;
  openModal: () => void;
  closeModal: () => void;

  // Form state
  message: string;
  error: string;
  isSubmitting: boolean;
  characterCount: number;
  maxLength: number;
  minLength: number;

  // Handlers
  handleMessageChange: (e: ChangeEvent<HTMLTextAreaElement>) => void;
  handleSubmit: (e: FormEvent<HTMLFormElement>) => void;
  resetForm: () => void;
}

export function useSystemAnnouncement(): UseSystemAnnouncementReturn {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { MIN_LENGTH, MAX_LENGTH } = VALIDATION.ANNOUNCEMENT;
  const characterCount = message.length;

  // Open modal
  const openModal = () => {
    setIsModalOpen(true);
    setError('');
  };

  // Close modal
  const closeModal = () => {
    setIsModalOpen(false);
    resetForm();
  };

  // Reset form
  const resetForm = () => {
    setMessage('');
    setError('');
  };

  // Handle message change
  const handleMessageChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    const newMessage = e.target.value;

    // Enforce max length
    if (newMessage.length <= MAX_LENGTH) {
      setMessage(newMessage);
      if (error) setError('');
    }
  };

  // Validate message
  const validateMessage = (): boolean => {
    if (!message.trim()) {
      setError('Announcement message is required');
      return false;
    }

    if (message.trim().length < MIN_LENGTH) {
      setError(`Announcement must be at least ${MIN_LENGTH} characters`);
      return false;
    }

    if (message.length > MAX_LENGTH) {
      setError(`Announcement must not exceed ${MAX_LENGTH} characters`);
      return false;
    }

    return true;
  };

  // Handle submit
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');

    // Validate
    if (!validateMessage()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const result = await NotificationService.createSystemAnnouncement(message.trim());

      toast.success(
        'Announcement sent!',
        `System announcement sent to ${result.sentCount} user${result.sentCount !== 1 ? 's' : ''}.`
      );

      closeModal();
    } catch (err: any) {
      const errorMessage = err.message || 'Failed to send announcement';
      setError(errorMessage);
      toast.error('Failed to send announcement', errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    // Modal state
    isModalOpen,
    openModal,
    closeModal,

    // Form state
    message,
    error,
    isSubmitting,
    characterCount,
    maxLength: MAX_LENGTH,
    minLength: MIN_LENGTH,

    // Handlers
    handleMessageChange,
    handleSubmit,
    resetForm,
  };
}
