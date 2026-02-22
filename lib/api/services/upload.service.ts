/**
 * Upload Service
 *
 * Handles file upload-related API calls
 */

import apiClient from '@/lib/api/client';
import { API_ENDPOINTS } from '@/lib/api/endpoints';
import type { ApiResponse } from '@/lib/types/common.types';

/**
 * Upload response interface
 */
export interface UploadResponse {
  id: string;
  url: string;
  filename: string;
  size: number;
  mimeType: string;
}

export const UploadService = {
  /**
   * Upload a single attachment
   * Endpoint: POST /uploads/attachment
   */
  async uploadAttachment(file: File): Promise<UploadResponse> {
    const formData = new FormData();
    formData.append('file', file);

    const response = await apiClient.post<ApiResponse<UploadResponse>>(
      API_ENDPOINTS.UPLOADS.ATTACHMENT,
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    );

    if (response.data.success && response.data.data) {
      return response.data.data;
    }

    throw new Error(response.data.message || 'Failed to upload file');
  },

  /**
   * Upload multiple attachments
   * Endpoint: POST /uploads/attachments
   */
  async uploadAttachments(files: File[]): Promise<UploadResponse[]> {
    const formData = new FormData();
    files.forEach((file) => {
      formData.append('files', file);
    });

    const response = await apiClient.post<ApiResponse<UploadResponse[]>>(
      API_ENDPOINTS.UPLOADS.ATTACHMENTS,
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    );

    if (response.data.success && response.data.data) {
      return response.data.data;
    }

    throw new Error(response.data.message || 'Failed to upload files');
  },

  /**
   * Delete an attachment
   * Endpoint: DELETE /uploads
   */
  async deleteAttachment(fileId: string): Promise<void> {
    const response = await apiClient.delete<ApiResponse<void>>(API_ENDPOINTS.UPLOADS.DELETE, {
      data: { fileId },
    });

    if (!response.data.success) {
      throw new Error(response.data.message || 'Failed to delete file');
    }
  },
};
