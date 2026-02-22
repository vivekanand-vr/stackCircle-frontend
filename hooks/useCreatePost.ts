import { useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { z } from 'zod';
import { useAuth } from '@/lib/context/AuthContext';
import { PostService } from '@/lib/api/services/post.service';
import apiClient from '@/lib/api/client';
import { API_ENDPOINTS } from '@/lib/api/endpoints';
import { getImageUrl, createImageMarkdown } from '@/lib/utils/helpers';
import type { PostType } from '@/lib/types/post.types';

interface CreatePostFormData {
  title: string;
  content: string;
  type: PostType;
  tags: string[];
}

const postSchema = z.object({
  title: z.string().min(10, 'Title must be at least 10 characters').max(200),
  content: z.string().min(20, 'Content must be at least 20 characters'),
  type: z.enum([
    'QUESTION',
    'PROBLEM',
    'IDEA',
    'TUTORIAL',
    'DISCUSSION',
    'SHOWCASE',
    'ANNOUNCEMENT',
  ]),
  tags: z.array(z.string()).max(5, 'Maximum 5 tags allowed'),
});

export const useCreatePost = () => {
  const router = useRouter();
  const { user, isAuthenticated, isLoading: isAuthLoading } = useAuth();

  const [formData, setFormData] = useState<CreatePostFormData>({
    title: '',
    content: '',
    type: 'QUESTION' as PostType,
    tags: [],
  });
  const [tagInput, setTagInput] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  // Tag management
  const handleAddTag = useCallback(() => {
    if (tagInput.trim() && formData.tags.length < 5 && !formData.tags.includes(tagInput.trim())) {
      setFormData((prev) => ({ ...prev, tags: [...prev.tags, tagInput.trim()] }));
      setTagInput('');
    }
  }, [tagInput, formData.tags]);

  const handleRemoveTag = useCallback((tag: string) => {
    setFormData((prev) => ({ ...prev, tags: prev.tags.filter((t) => t !== tag) }));
  }, []);

  // Image upload handler
  const handleImageUpload = useCallback(async (file: File): Promise<string> => {
    setIsUploading(true);
    try {
      const formDataUpload = new FormData();
      formDataUpload.append('file', file);

      const response = await apiClient.post(API_ENDPOINTS.UPLOADS.ATTACHMENT, formDataUpload, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      if (response.data.success && response.data.data?.url) {
        // Use the helper to construct full URL from relative path
        const fullUrl = getImageUrl(response.data.data.url);
        if (!fullUrl) {
          throw new Error('Failed to generate image URL');
        }
        return fullUrl;
      }

      throw new Error('Upload failed');
    } catch (error: any) {
      console.error('Image upload failed:', error);
      alert('Failed to upload image. Please try again.');
      throw error;
    } finally {
      setIsUploading(false);
    }
  }, []);

  // Handle paste event for image uploads
  const handlePaste = useCallback(
    async (event: React.ClipboardEvent) => {
      const items = event.clipboardData?.items;
      if (!items) return;

      for (let i = 0; i < items.length; i++) {
        const item = items[i];
        if (item.type.indexOf('image') !== -1) {
          event.preventDefault();
          const file = item.getAsFile();
          if (file) {
            const url = await handleImageUpload(file);
            const imageMarkdown = createImageMarkdown(url);
            setFormData((prev) => ({
              ...prev,
              content: prev.content + imageMarkdown,
            }));
          }
        }
      }
    },
    [handleImageUpload]
  );

  // Handle file input for image uploads
  const handleImageSelect = useCallback(
    async (event: React.ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];
      if (file && file.type.startsWith('image/')) {
        const url = await handleImageUpload(file);
        const imageMarkdown = createImageMarkdown(url);
        setFormData((prev) => ({
          ...prev,
          content: prev.content + imageMarkdown,
        }));
        // Reset the input
        event.target.value = '';
      }
    },
    [handleImageUpload]
  );

  // Form submission
  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      setErrors({});

      // Check if user is authenticated
      if (!user) {
        alert('You must be logged in to create a post');
        router.push('/login');
        return;
      }

      try {
        // Validate form data
        postSchema.parse(formData);
        setIsSubmitting(true);

        // Create post via API
        const createdPost = await PostService.createPost({
          title: formData.title,
          content: formData.content,
          type: formData.type,
          authorId: user.id,
          tags: formData.tags.length > 0 ? formData.tags : undefined,
        });

        console.log('Post created successfully:', createdPost);

        // Redirect to the created post or home page
        router.push('/');
      } catch (error: any) {
        console.error('Error creating post:', error);

        if (error instanceof z.ZodError) {
          const fieldErrors: Record<string, string> = {};
          error.issues.forEach((err: z.ZodIssue) => {
            if (err.path[0]) {
              fieldErrors[err.path[0].toString()] = err.message;
            }
          });
          setErrors(fieldErrors);
        } else {
          alert(error.message || 'Failed to create post. Please try again.');
        }
      } finally {
        setIsSubmitting(false);
      }
    },
    [user, formData, router]
  );

  // Update form field
  const updateFormField = useCallback(
    <K extends keyof CreatePostFormData>(field: K, value: CreatePostFormData[K]) => {
      setFormData((prev) => ({ ...prev, [field]: value }));
    },
    []
  );

  return {
    // State
    formData,
    tagInput,
    errors,
    isSubmitting,
    isUploading,
    isAuthLoading,
    isAuthenticated,

    // Setters
    setTagInput,
    updateFormField,

    // Handlers
    handleAddTag,
    handleRemoveTag,
    handleImageUpload,
    handlePaste,
    handleImageSelect,
    handleSubmit,
  };
};
