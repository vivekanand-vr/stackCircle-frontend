import { Loader2, Mail } from 'lucide-react';

export const LoadingVerification = () => {
  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-base-100 rounded-2xl shadow-2xl border border-base-300 p-8 max-w-sm mx-4 animate-in zoom-in-95 duration-200">
        <div className="flex flex-col items-center text-center">
          {/* Animated Mail Icon */}
          <div className="relative mb-4">
            <Mail className="w-16 h-16 text-primary animate-pulse" />
          </div>

          {/* Message */}
          <h3 className="text-xl font-semibold text-base-content mb-2">
            Sending Verification Code
          </h3>
          <p className="text-sm text-base-content/70 mb-4">
            We're sending a verification code to your email. This will only take a moment...
          </p>

          {/* Loading Dots */}
          <div className="flex gap-1">
            <div
              className="w-2 h-2 bg-primary rounded-full animate-bounce"
              style={{ animationDelay: '0s' }}
            ></div>
            <div
              className="w-2 h-2 bg-primary rounded-full animate-bounce"
              style={{ animationDelay: '0.1s' }}
            ></div>
            <div
              className="w-2 h-2 bg-primary rounded-full animate-bounce"
              style={{ animationDelay: '0.2s' }}
            ></div>
          </div>
        </div>
      </div>
    </div>
  );
};
