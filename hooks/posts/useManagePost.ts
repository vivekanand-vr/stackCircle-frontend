import { useState, useCallback, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { z } from 'zod';
import { useAuth } from '@/lib/context/AuthContext';
import { PostService } from '@/lib/api/services/post.service';
import apiClient from '@/lib/api/client';
import { API_ENDPOINTS } from '@/lib/api/endpoints';
import { getImageUrl, createImageMarkdown } from '@/lib/utils/helpers';
import { toast } from '@/lib/utils/toast';
import { VALIDATION, UPLOAD_CONFIG } from '@/config/env';
import type { PostType } from '@/lib/types/post.types';

interface ManagePostFormData {
  title: string;
  content: string;
  type: PostType;
  tags: string[];
}

const postSchema = z.object({
  title: z
    .string()
    .min(
      VALIDATION.POST.TITLE.MIN_LENGTH,
      `Title must be at least ${VALIDATION.POST.TITLE.MIN_LENGTH} characters`
    )
    .max(
      VALIDATION.POST.TITLE.MAX_LENGTH,
      `Title must be at most ${VALIDATION.POST.TITLE.MAX_LENGTH} characters`
    ),
  content: z
    .string()
    .min(
      VALIDATION.POST.CONTENT.MIN_LENGTH,
      `Content must be at least ${VALIDATION.POST.CONTENT.MIN_LENGTH} characters`
    )
    .max(
      VALIDATION.POST.CONTENT.MAX_LENGTH,
      `Content must be at most ${VALIDATION.POST.CONTENT.MAX_LENGTH} characters`
    ),
  type: z.enum([
    'QUESTION',
    'PROBLEM',
    'IDEA',
    'TUTORIAL',
    'DISCUSSION',
    'SHOWCASE',
    'ANNOUNCEMENT',
  ]),
  tags: z
    .array(z.string())
    .max(VALIDATION.POST.TAGS.MAX_COUNT, `Maximum ${VALIDATION.POST.TAGS.MAX_COUNT} tags allowed`),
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
          router.push('/feed');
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
        router.push('/feed');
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
    if (!tagInput.trim()) return;

    // Check if max tags reached
    if (formData.tags.length >= VALIDATION.POST.TAGS.MAX_COUNT) {
      toast.error(
        'Maximum tags reached',
        `You can only add up to ${VALIDATION.POST.TAGS.MAX_COUNT} tags`
      );
      return;
    }

    // Check if tag already exists
    if (formData.tags.includes(tagInput.trim())) {
      toast.warning('Duplicate tag', 'This tag has already been added');
      return;
    }

    setFormData((prev) => ({ ...prev, tags: [...prev.tags, tagInput.trim()] }));
    setTagInput('');
  }, [tagInput, formData.tags]);

  const handleRemoveTag = useCallback((tag: string) => {
    setFormData((prev) => ({ ...prev, tags: prev.tags.filter((t) => t !== tag) }));
  }, []);

  // Image upload handler
  const handleImageUpload = useCallback(async (file: File): Promise<string | null> => {
    // Validate file type
    if (!(UPLOAD_CONFIG.ALLOWED_IMAGE_TYPES as readonly string[]).includes(file.type)) {
      const allowedTypes = UPLOAD_CONFIG.ALLOWED_IMAGE_TYPES.map((type) => type.split('/')[1]).join(
        ', '
      );
      toast.error(
        'Invalid file type',
        `Please upload one of the following formats: ${allowedTypes}`
      );
      return null;
    }

    // Validate file size
    if (file.size > UPLOAD_CONFIG.MAX_IMAGE_SIZE) {
      const maxSizeMB = UPLOAD_CONFIG.MAX_IMAGE_SIZE / (1024 * 1024);
      const fileSizeMB = (file.size / (1024 * 1024)).toFixed(2);

      const message = `Maximum file size is ${maxSizeMB}MB. Your file is ${fileSizeMB}MB`;
      toast.error('File too large', message);
      return null;
    }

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
          toast.error('Upload failed', 'Failed to generate image URL');
          return null;
        }
        toast.success('Image uploaded', 'Your image has been uploaded successfully');
        return fullUrl;
      }
      toast.error('Upload failed', 'Unable to upload image. Please try again.');
      return null;
    } catch (error: any) {
      console.error('Image upload failed:', error);
      toast.error('Upload failed', error.message || 'Failed to upload image. Please try again.');
      return null;
    } finally {
      setIsUploading(false);
    }
  }, []);

  // Handle paste event for image uploads and YouTube URLs
  const handlePaste = useCallback(
    async (event: React.ClipboardEvent) => {
      const items = event.clipboardData?.items;
      if (!items) return;

      // Check for images first
      for (let i = 0; i < items.length; i++) {
        const item = items[i];
        if (item.type.indexOf('image') !== -1) {
          event.preventDefault();
          const file = item.getAsFile();
          if (file) {
            const url = await handleImageUpload(file);
            if (url) {
              const imageMarkdown = createImageMarkdown(url);
              setFormData((prev) => ({
                ...prev,
                content: prev.content + imageMarkdown,
              }));
            }
          }
          return;
        }
      }

      // Check for YouTube URLs in pasted text
      const pastedText = event.clipboardData?.getData('text');
      if (pastedText) {
        const trimmedText = pastedText.trim();
        // Regex to detect YouTube URLs
        const youtubeRegex =
          /^https?:\/\/(?:www\.)?(?:youtube\.com\/watch\?v=|youtu\.be\/)[\w-]+(?:[^\s]*)?$/;

        if (youtubeRegex.test(trimmedText)) {
          event.preventDefault();
          // Format as markdown link
          const markdownLink = `[YouTube Video](${trimmedText})\n\n`;

          setFormData((prev) => ({
            ...prev,
            content: prev.content + markdownLink,
          }));
        }
      }
    },
    [handleImageUpload]
  );

  // Handle file input for image uploads
  const handleImageSelect = useCallback(
    async (event: React.ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];
      if (!file) return;

      const url = await handleImageUpload(file);
      if (url) {
        const imageMarkdown = createImageMarkdown(url);
        setFormData((prev) => ({
          ...prev,
          content: prev.content + imageMarkdown,
        }));
      }

      // Reset the input
      event.target.value = '';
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
          // Redirect to the feed page
          router.push('/feed');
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

          // Show toast notification for validation errors
          toast.error(
            'Validation error',
            error.issues[0]?.message || 'Please check your inputs and try again.'
          );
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
    isMaxTagsReached: formData.tags.length >= VALIDATION.POST.TAGS.MAX_COUNT,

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
};;
