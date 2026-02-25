import { useState, ChangeEvent, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { loginSchema } from '@/lib/utils/schemas';
import { useAuth } from '@/lib/context/AuthContext';
import { toast } from '@/lib/utils/toast';

interface LoginFormData {
  identifier: string;
  password: string;
  rememberMe: boolean;
}

interface LoginErrors {
  identifier?: string;
  password?: string;
  general?: string;
}

export function useLogin() {
  const router = useRouter();
  const { login, isLoading, isAuthenticated } = useAuth();

  const [formData, setFormData] = useState<LoginFormData>({
    identifier: '',
    password: '',
    rememberMe: false,
  });

  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<LoginErrors>({});

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));

    // Clear field-specific error when user starts typing
    if (errors[name as keyof LoginErrors]) {
      setErrors((prev) => ({
        ...prev,
        [name]: undefined,
      }));
    }
  };

  const togglePassword = () => {
    setShowPassword((prev) => !prev);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrors({});

    // Validate form data
    const validation = loginSchema.safeParse(formData);
    if (!validation.success) {
      const fieldErrors: LoginErrors = {};
      validation.error.issues.forEach((err) => {
        if (err.path[0]) {
          fieldErrors[err.path[0] as keyof LoginErrors] = err.message;
        }
      });
      setErrors(fieldErrors);
      return;
    }

    try {
      await login({
        emailOrUsername: formData.identifier,
        password: formData.password,
        rememberMe: formData.rememberMe,
      });
      toast.success('Welcome back!', 'You have successfully logged in');
      // Redirect will be handled by the page component based on isAuthenticated
    } catch (error: any) {
      const errorMessage = error.message || 'Failed to sign in. Please check your credentials.';
      setErrors({
        general: errorMessage,
      });
      toast.error('Login failed', errorMessage);
    }
  };

  return {
    formData,
    showPassword,
    errors,
    isLoading,
    isAuthenticated,
    handleChange,
    togglePassword,
    handleSubmit,
  };
}
