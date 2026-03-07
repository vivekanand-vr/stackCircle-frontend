import { useState, ChangeEvent, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { registerSchema } from '@/lib/utils/schemas';
import { useAuth } from '@/lib/context/AuthContext';
import { toast } from '@/lib/utils/toast';

interface RegisterFormData {
  fullName: string;
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
  acceptTerms: boolean;
}

interface RegisterErrors {
  fullName?: string;
  username?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
  acceptTerms?: string;
  general?: string;
}

export function useRegister() {
  const router = useRouter();
  const { register: registerUser, isLoading, isAuthenticated } = useAuth();

  const [formData, setFormData] = useState<RegisterFormData>({
    fullName: '',
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    acceptTerms: false,
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState<RegisterErrors>({});

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));

    // Clear field-specific error when user starts typing
    if (errors[name as keyof RegisterErrors]) {
      setErrors((prev) => ({
        ...prev,
        [name]: undefined,
      }));
    }
  };

  const togglePassword = () => {
    setShowPassword((prev) => !prev);
  };

  const toggleConfirmPassword = () => {
    setShowConfirmPassword((prev) => !prev);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrors({});

    // Validate form data
    const validation = registerSchema.safeParse(formData);
    if (!validation.success) {
      const fieldErrors: RegisterErrors = {};
      validation.error.issues.forEach((err) => {
        if (err.path[0]) {
          fieldErrors[err.path[0] as keyof RegisterErrors] = err.message;
        }
      });
      setErrors(fieldErrors);
      return;
    }

    try {
      // Split fullName into firstName and lastName
      const nameParts = formData.fullName.trim().split(' ');
      const firstName = nameParts[0] || '';
      const lastName = nameParts.slice(1).join(' ') || nameParts[0] || '';

      await registerUser({
        username: formData.username,
        email: formData.email,
        password: formData.password,
        firstName,
        lastName,
      });

      // Show success message with user's name
      const displayName = firstName || formData.username;
      toast.success(
        'Registration successful! 🎉',
        `Welcome, ${displayName}! Please check your email for the verification code.`
      );

      // Redirect to email verification page with email as query param
      router.push(`/verify-email?email=${encodeURIComponent(formData.email)}`);
    } catch (error: any) {
      const errorMessage = error.message || 'Registration failed. Please try again.';
      setErrors({
        general: errorMessage,
      });
      toast.error('Registration failed', errorMessage);
    }
  };

  return {
    formData,
    showPassword,
    showConfirmPassword,
    errors,
    isLoading,
    isAuthenticated,
    handleChange,
    togglePassword,
    toggleConfirmPassword,
    handleSubmit,
  };
}
