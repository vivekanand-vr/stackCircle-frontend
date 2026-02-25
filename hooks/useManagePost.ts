import { useState, useCallback, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { z } from 'zod';
import { useAuth } from '@/lib/context/AuthContext';
import { PostService } from '@/lib/api/services/post.service';
import apiClient from '@/lib/api/client';
import { API_ENDPOINTS } from '@/lib/api/endpoints';
import { getImageUrl, createImageMarkdown } from '@/lib/utils/helpers';
import { toast } from '@/lib/utils/toast';
import type { PostType } from '@/lib/types/post.types';

interface ManagePostFormData {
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

interface UseManagePostOptions {
  postId?: string; // If provided, we're in edit mode
}

export const useManagePost = ({ postId }: UseManagePostOptions = {}) => {
  const router = useRouter();
  const { user, isAuthenticated, isLoading: isAuthLoading } = useAuth();
  const isEditMode = Boolean(postId);

  const [formData, setFormData] = useState<ManagePostFormData>({
    title: '',
    content: '',
    type: 'QUESTION' as PostType,
    tags: [],
  });
  const [tagInput, setTagInput] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [isLoading, setIsLoading] = useState(isEditMode);

  // Load post data for edit mode
  useEffect(() => {
    const loadPost = async () => {
      if (!postId) return;

      try {
        setIsLoading(true);
        const post = await PostService.getPostById(postId);

        // Check if user is the author
        if (user && post.authorId !== user.id) {
          toast.error('Unauthorized', 'You are not authorized to edit this post');
          router.push('/');
          return;
        }

        setFormData({
          title: post.title,
          content: post.content,
          type: post.type,
          tags: post.tags?.map((pt) => pt.tag.name) || [],
        });
      } catch (error: any) {
        console.error('Failed to load post:', error);
        toast.error('Failed to load post', error.message || 'Unable to load post data');
        router.push('/');
      } finally {
        setIsLoading(false);
      }
    };

    if (postId && user) {
      loadPost();
    }
  }, [postId, router, user]);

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
      toast.error('Upload failed', 'Failed to upload image. Please try again.');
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
        toast.error('Authentication required', 'You must be logged in to create or edit a post');
        router.push('/login');
        return;
      }

      try {
        // Validate form data
        postSchema.parse(formData);
        setIsSubmitting(true);

        if (isEditMode && postId) {
          // Update existing post
          await PostService.updatePost(postId, {
            title: formData.title,
            content: formData.content,
            type: formData.type,
            tags: formData.tags.length > 0 ? formData.tags : undefined,
          });

          toast.success('Post updated', 'Your post has been updated successfully');
          // Redirect to the post detail page
          router.push(`/post/${postId}`);
        } else {
          // Create new post
          await PostService.createPost({
            title: formData.title,
            content: formData.content,
            type: formData.type,
            authorId: user.id,
            tags: formData.tags.length > 0 ? formData.tags : undefined,
          });

          toast.success('Post created', 'Your post has been created successfully');
          // Redirect to the home page
          router.push('/');
        }
      } catch (error: any) {
        console.error('Error saving post:', error);

        if (error instanceof z.ZodError) {
          const fieldErrors: Record<string, string> = {};
          error.issues.forEach((err: z.ZodIssue) => {
            if (err.path[0]) {
              fieldErrors[err.path[0].toString()] = err.message;
            }
          });
          setErrors(fieldErrors);
        } else {
          toast.error(
            `Failed to ${isEditMode ? 'update' : 'create'} post`,
            error.message || 'Please try again.'
          );
        }
      } finally {
        setIsSubmitting(false);
      }
    },
    [user, formData, router, isEditMode, postId]
  );

  // Update form field
  const updateFormField = useCallback(
    <K extends keyof ManagePostFormData>(field: K, value: ManagePostFormData[K]) => {
      setFormData((prev) => ({ ...prev, [field]: value }));
    },
    []
  );

  return {
    // Mode
    isEditMode,

    // State
    formData,
    tagInput,
    errors,
    isSubmitting,
    isUploading,
    isLoading,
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
