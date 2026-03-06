import { useEffect, useState, useCallback } from 'react';
import { z } from 'zod';
import { VALIDATION } from '@/config/env';

export interface PasswordChangeForm {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

export interface PasswordChangeErrors {
  currentPassword?: string;
  newPassword?: string;
  confirmPassword?: string;
  general?: string;
}

interface UsePasswordChangeParams {
  isOpen: boolean;
  onSubmit: (data: { currentPassword: string; newPassword: string }) => Promise<void>;
  isSubmitting?: boolean;
}

const passwordSchema = z
  .object({
    currentPassword: z.string().min(1, 'Current password is required'),
    newPassword: z
      .string()
      .min(
        VALIDATION.PASSWORD.MIN_LENGTH,
        `Password must be at least ${VALIDATION.PASSWORD.MIN_LENGTH} characters`
      )
      .max(
        VALIDATION.PASSWORD.MAX_LENGTH,
        `Password must be less than ${VALIDATION.PASSWORD.MAX_LENGTH} characters`
      )
      .regex(VALIDATION.PASSWORD.PATTERN, 'Use upper, lower, number, and special characters'),
    confirmPassword: z.string().min(1, 'Please confirm your new password'),
  })
  .superRefine((data, ctx) => {
    if (data.newPassword === data.currentPassword) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['newPassword'],
        message: 'New password must differ from current password',
      });
    }

    if (data.confirmPassword !== data.newPassword) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['confirmPassword'],
        message: 'Passwords do not match',
      });
    }
  });

const initialFormState: PasswordChangeForm = {
  currentPassword: '',
  newPassword: '',
  confirmPassword: '',
};

export function usePasswordChange({
  isOpen,
  onSubmit,
  isSubmitting = false,
}: UsePasswordChangeParams) {
  const [formData, setFormData] = useState<PasswordChangeForm>(initialFormState);
  const [errors, setErrors] = useState<PasswordChangeErrors>({});
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setFormData(initialFormState);
      setErrors({});
      setShowCurrent(false);
      setShowNew(false);
      setShowConfirm(false);
    }
  }, [isOpen]);

  const handleChange = useCallback((field: keyof PasswordChangeForm, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  }, []);

  const validate = useCallback(() => {
    const result = passwordSchema.safeParse(formData);

    if (!result.success) {
      const fieldErrors: PasswordChangeErrors = {};
      result.error.issues.forEach((issue: z.ZodIssue) => {
        const field = issue.path[0];
        if (typeof field === 'string') {
          fieldErrors[field as keyof PasswordChangeErrors] = issue.message;
        }
      });
      setErrors(fieldErrors);
      return false;
    }

    setErrors({});
    return true;
  }, [formData]);

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      if (!validate()) return;

      setErrors((prev) => ({ ...prev, general: undefined }));

      try {
        await onSubmit({
          currentPassword: formData.currentPassword,
          newPassword: formData.newPassword,
        });
      } catch (error: any) {
        const message = error?.message || 'Failed to update password. Please try again.';
        setErrors((prev) => ({ ...prev, general: message }));
      }
    },
    [formData.currentPassword, formData.newPassword, onSubmit, validate]
  );

  return {
    formData,
    errors,
    isSubmitting,
    showCurrent,
    showNew,
    showConfirm,
    toggleShowCurrent: () => setShowCurrent((prev) => !prev),
    toggleShowNew: () => setShowNew((prev) => !prev),
    toggleShowConfirm: () => setShowConfirm((prev) => !prev),
    handleChange,
    handleSubmit,
  };
}
