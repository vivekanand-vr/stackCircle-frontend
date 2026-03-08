/**
 * ImportMarkdownButton Component
 * Handles markdown file import with validation and error handling
 */

'use client';

import { useRef } from 'react';
import { Button } from '@/components/ui/Button';
import { FileText } from 'lucide-react';
import { toast } from '@/lib/utils/toast';

interface ImportMarkdownButtonProps {
  onImport: (content: string) => void;
  disabled?: boolean;
  className?: string;
  'data-tour'?: string;
}

export default function ImportMarkdownButton({
  onImport,
  disabled = false,
  className,
  'data-tour': dataTour,
}: ImportMarkdownButtonProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  /**
   * Handle markdown file import
   * Reads the markdown file and passes content to parent via callback
   */
  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validate file type
    const validTypes = ['.md', '.markdown', '.txt'];
    const fileExtension = '.' + file.name.split('.').pop()?.toLowerCase();

    if (!validTypes.includes(fileExtension)) {
      toast.error('Invalid file type', 'Please select a Markdown file (.md, .markdown, or .txt)');
      event.target.value = ''; // Reset input
      return;
    }

    // Validate file size (max 5MB)
    const maxSize = 5 * 1024 * 1024; // 5MB
    if (file.size > maxSize) {
      toast.error('File too large', 'Markdown file must be less than 5MB');
      event.target.value = ''; // Reset input
      return;
    }

    try {
      const text = await file.text();

      if (!text.trim()) {
        toast.warning('Empty file', 'The selected file is empty');
        event.target.value = '';
        return;
      }

      // Pass content to parent component
      onImport(text);
      toast.success('Markdown imported', `Content from "${file.name}" has been loaded`);
    } catch (error) {
      console.error('Failed to read markdown file:', error);
      toast.error('Import failed', 'Unable to read the markdown file. Please try again.');
    } finally {
      event.target.value = ''; // Reset input
    }
  };

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <>
      <input
        ref={fileInputRef}
        type="file"
        accept=".md,.markdown,.txt"
        onChange={handleFileChange}
        className="hidden"
        aria-label="Import markdown file"
      />
      <Button
        type="button"
        onClick={handleButtonClick}
        disabled={disabled}
        variant="outline"
        iconLeft={<FileText className="w-4 h-4" />}
        className={className}
        data-tour={dataTour}
      >
        Import MD
      </Button>
    </>
  );
}
