'use client';

import { ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';

const BackButton = () => {
  const router = useRouter();

  return (
    <button
      onClick={() => router.back()}
      className="flex items-center gap-2 text-base-content/60 hover:text-base-content mb-6 transition-colors"
    >
      <ArrowLeft className="w-5 h-5" />
      Back to feed
    </button>
  );
};

export default BackButton;
