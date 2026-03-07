import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { PostService } from '@/lib/api/services/post.service';
import { useAuth } from '@/lib/context/AuthContext';
import type { Post } from '@/lib/types/post.types';

export const usePostDetail = (postId: string) => {
  const router = useRouter();
  const { user, isAuthenticated } = useAuth();

  const [post, setPost] = useState<Post | null>(null);
  const [userVote, setUserVote] = useState<'like' | 'dislike' | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetchData = useCallback(async () => {
    try {
      setIsLoading(true);
      const postData = await PostService.getPostById(postId);
      setPost(postData);

      if (postData.isLiked) {
        setUserVote('like');
      } else if (postData.isDisliked) {
        setUserVote('dislike');
      } else {
        setUserVote(null);
      }
    } catch (error: any) {
      console.error('Failed to fetch post:', error);
      alert(error.message || 'Failed to load post');
      router.push('/feed');
    } finally {
      setIsLoading(false);
    }
  }, [postId, router]);

  useEffect(() => {
    if (postId) {
      fetchData();
    }
  }, [postId, fetchData]);

  const handleVote = useCallback(
    async (type: 'like' | 'dislike') => {
      if (!isAuthenticated || !user || !post) {
        alert('Please login to vote');
        router.push('/login');
        return;
      }

      try {
        if (userVote === type) {
          await PostService.removeReaction(post.id, user.id);
          setUserVote(null);
          setPost({
            ...post,
            likeCount: type === 'like' ? post.likeCount - 1 : post.likeCount,
            dislikeCount: type === 'dislike' ? post.dislikeCount - 1 : post.dislikeCount,
            isLiked: false,
            isDisliked: false,
          });
        } else {
          await PostService.reactToPost(post.id, type === 'like' ? 'LIKE' : 'DISLIKE', user.id);
          const prevVote = userVote;
          setUserVote(type);
          setPost({
            ...post,
            likeCount:
              type === 'like'
                ? post.likeCount + 1
                : prevVote === 'like'
                  ? post.likeCount - 1
                  : post.likeCount,
            dislikeCount:
              type === 'dislike'
                ? post.dislikeCount + 1
                : prevVote === 'dislike'
                  ? post.dislikeCount - 1
                  : post.dislikeCount,
            isLiked: type === 'like',
            isDisliked: type === 'dislike',
          });
        }
      } catch (error: any) {
        console.error('Failed to vote:', error);
        alert(error.message || 'Failed to vote');
      }
    },
    [isAuthenticated, user, post, userVote, router]
  );

  return {
    post,
    userVote,
    isLoading,
    handleVote,
  };
};
