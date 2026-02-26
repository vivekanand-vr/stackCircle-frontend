/**
 * GuidedTour Component
 * Interactive onboarding tour with spotlight effects
 */

'use client';

import { useEffect, useState, useCallback } from 'react';
import { X, ChevronRight, ChevronLeft } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export interface TourStep {
  target: string; // CSS selector or data-tour attribute
  title: string;
  content: string;
  placement?: 'top' | 'bottom' | 'left' | 'right';
  disableBeacon?: boolean;
}

interface GuidedTourProps {
  steps: TourStep[];
  isActive: boolean;
  onComplete: () => void;
  onSkip: () => void;
}

export function GuidedTour({ steps, isActive, onComplete, onSkip }: GuidedTourProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [tooltipPosition, setTooltipPosition] = useState({ top: 0, left: 0 });
  const [targetRect, setTargetRect] = useState<DOMRect | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  // Detect mobile screen size
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024); // lg breakpoint
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Reset to first step when tour becomes active
  useEffect(() => {
    if (isActive) {
      setCurrentStep(0);
    }
  }, [isActive]);

  const getCurrentElement = useCallback(() => {
    const step = steps[currentStep];
    if (!step) return null;

    // Try data-tour attribute first, then fallback to selector
    let element = document.querySelector(`[data-tour="${step.target}"]`);
    if (!element) {
      element = document.querySelector(step.target);
    }
    return element as HTMLElement | null;
  }, [currentStep, steps]);

  const calculatePosition = useCallback(() => {
    const element = getCurrentElement();
    if (!element) return;

    const rect = element.getBoundingClientRect();
    setTargetRect(rect);

    const step = steps[currentStep];
    const placement = step.placement || 'bottom';
    const spacing = isMobile ? 10 : 20;
    const tooltipWidth = isMobile ? Math.min(window.innerWidth - 32, 340) : 380;

    let top = 0;
    let left = 0;

    if (isMobile) {
      // On mobile, always position tooltip at bottom center of screen
      top = window.innerHeight - 320 + window.scrollY; // Fixed position near bottom
      left = 16; // 16px padding from edges
    } else {
      // Desktop positioning logic
      switch (placement) {
        case 'bottom':
          top = rect.bottom + spacing + window.scrollY;
          left = rect.left + rect.width / 2 - tooltipWidth / 2 + window.scrollX;
          break;
        case 'top':
          top = rect.top - spacing + window.scrollY - 200; // Approximate tooltip height
          left = rect.left + rect.width / 2 - tooltipWidth / 2 + window.scrollX;
          break;
        case 'right':
          top = rect.top + rect.height / 2 + window.scrollY - 100;
          left = rect.right + spacing + window.scrollX;
          break;
        case 'left':
          top = rect.top + rect.height / 2 + window.scrollY - 100;
          left = rect.left - spacing - tooltipWidth + window.scrollX;
          break;
      }

      // Keep tooltip within viewport
      const maxLeft = window.innerWidth - tooltipWidth - 20;
      left = Math.max(20, Math.min(left, maxLeft));
      top = Math.max(20, top);
    }

    setTooltipPosition({ top, left });
  }, [currentStep, steps, getCurrentElement, isMobile]);

  useEffect(() => {
    if (!isActive) return;

    const element = getCurrentElement();
    if (element) {
      // Scroll element into view
      element.scrollIntoView({ behavior: 'smooth', block: 'center' });

      // Wait for scroll animation
      setTimeout(() => {
        calculatePosition();

        // Add spotlight class
        element.classList.add('tour-spotlight');
        element.setAttribute('aria-describedby', 'tour-tooltip');
      }, 300);
    }

    return () => {
      if (element) {
        element.classList.remove('tour-spotlight');
        element.removeAttribute('aria-describedby');
      }
    };
  }, [currentStep, isActive, getCurrentElement, calculatePosition]);

  useEffect(() => {
    if (!isActive) return;

    const handleResize = () => calculatePosition();
    const handleScroll = () => calculatePosition();

    window.addEventListener('resize', handleResize);
    window.addEventListener('scroll', handleScroll, true);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScroll, true);
    };
  }, [isActive, calculatePosition]);

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onComplete();
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSkip = () => {
    onSkip();
  };

  // Keyboard navigation
  useEffect(() => {
    if (!isActive) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      switch (event.key) {
        case 'ArrowLeft':
          event.preventDefault();
          if (currentStep > 0) {
            setCurrentStep(currentStep - 1);
          }
          break;
        case 'ArrowRight':
          event.preventDefault();
          if (currentStep < steps.length - 1) {
            setCurrentStep(currentStep + 1);
          } else {
            onComplete();
          }
          break;
        case 'Escape':
          event.preventDefault();
          onSkip();
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isActive, currentStep, steps.length, onComplete, onSkip]);

  if (!isActive || !steps[currentStep]) return null;

  const step = steps[currentStep];
  const isLastStep = currentStep === steps.length - 1;
  const isFirstStep = currentStep === 0;

  return (
    <>
      {/* Overlay with spotlight effect */}
      <div
        className="fixed inset-0 z-1000 pointer-events-none"
        style={{
          background: `radial-gradient(circle at ${
            targetRect ? targetRect.left + targetRect.width / 2 : 0
          }px ${targetRect ? targetRect.top + targetRect.height / 2 : 0}px, 
            transparent 0px, 
            transparent ${targetRect ? Math.max(targetRect.width, targetRect.height) / 2 + 10 : 0}px,
            rgba(0, 0, 0, 0.75) ${targetRect ? Math.max(targetRect.width, targetRect.height) / 2 + 60 : 100}px)`,
          transition: 'background 0.3s ease-in-out',
        }}
        aria-hidden="true"
      />

      {/* Spotlight border */}
      {targetRect && (
        <div
          className="fixed z-1200 pointer-events-none border-4 border-primary rounded-lg shadow-2xl"
          style={{
            top: targetRect.top - 4 + window.scrollY,
            left: targetRect.left - 4,
            width: targetRect.width + 8,
            height: targetRect.height + 8,
            transition: 'all 0.3s ease-in-out',
            boxShadow: '0 0 0 4px rgba(139, 92, 246, 0.3), 0 0 40px rgba(139, 92, 246, 0.4)',
          }}
          aria-hidden="true"
        />
      )}

      {/* Tooltip */}
      <div
        id="tour-tooltip"
        role="dialog"
        aria-modal="true"
        aria-labelledby="tour-title"
        aria-describedby="tour-description"
        className="fixed z-10000 bg-base-100 rounded-xl shadow-2xl border-2 border-primary animate-fadeIn"
        style={{
          top: tooltipPosition.top,
          left: tooltipPosition.left,
          width: isMobile ? `calc(100vw - 32px)` : '380px',
          maxWidth: isMobile ? '340px' : '380px',
          padding: isMobile ? '1rem' : '1.5rem',
        }}
      >
        {/* Close button */}
        <button
          onClick={handleSkip}
          className="absolute top-3 right-3 text-base-content/50 hover:text-base-content transition-colors"
          aria-label="Skip tour"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Step indicator */}
        <div className="flex items-center gap-2 mb-3">
          {steps.map((_, index) => (
            <div
              key={index}
              className={`h-1.5 rounded-full transition-all ${
                index === currentStep
                  ? 'bg-primary w-8'
                  : index < currentStep
                    ? 'bg-primary/50 w-4'
                    : 'bg-base-300 w-4'
              }`}
              aria-label={`Step ${index + 1} of ${steps.length}${
                index === currentStep ? ' (current)' : ''
              }`}
            />
          ))}
        </div>

        {/* Content */}
        <h3 id="tour-title" className="text-lg sm:text-xl font-bold text-base-content mb-2">
          {step.title}
        </h3>
        <p
          id="tour-description"
          className="text-base-content/70 text-xs sm:text-sm mb-4 sm:mb-6 leading-relaxed"
        >
          {step.content}
        </p>

        {/* Navigation */}
        <div className="flex flex-row items-center justify-between gap-2">
          {/* Back button - always on left */}
          <Button
            onClick={handlePrevious}
            disabled={isFirstStep}
            variant="outline"
            size="sm"
            className="gap-1"
            iconLeft={<ChevronLeft className="w-4 h-4" />}
          >
            Back
          </Button>

          {/* Skip and Next buttons - on right */}
          <div className="flex gap-2">
            <Button
              onClick={handleSkip}
              variant="ghost"
              size="sm"
              className="text-base-content/60 text-xs sm:text-sm"
            >
              Skip
            </Button>
            <Button
              onClick={handleNext}
              variant="primary"
              size="sm"
              className="gap-1"
              iconRight={!isLastStep ? <ChevronRight className="w-4 h-4" /> : undefined}
            >
              {isLastStep ? 'Finish' : 'Next'}
            </Button>
          </div>
        </div>

        {/* Step counter */}
        <p className="text-center text-xs text-base-content/50 mt-3 sm:mt-4">
          Step {currentStep + 1} of {steps.length}
        </p>
      </div>

      {/* Add styles for spotlight effect */}
      <style jsx global>{`
        .tour-spotlight {
          position: relative;
          z-index: 2000 !important;
          pointer-events: auto !important;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
      `}</style>
    </>
  );
}
