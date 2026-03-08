/**
 * Tour Context
 * Provides global tour state management across the application
 */

'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

const TOUR_STORAGE_KEY = 'stackcircle_tour_completed';
const TOUR_CONTINUE_KEY = 'stackcircle_tour_continue'; // Track if tour should continue on next page

interface TourContextType {
  isTourActive: boolean;
  hasCompletedTour: boolean;
  isMobile: boolean;
  shouldContinueTour: boolean;
  startTour: () => void;
  completeTour: () => void;
  skipTour: () => void;
  resetTour: () => void;
  continueTour: () => void; // Navigate to next page and continue tour
  checkAndStartTour: () => void; // Check if tour should auto-start
}

const TourContext = createContext<TourContextType | undefined>(undefined);

export function TourProvider({ children }: { children: ReactNode }) {
  const [isTourActive, setIsTourActive] = useState(false);
  const [hasCompletedTour, setHasCompletedTour] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [shouldContinueTour, setShouldContinueTour] = useState(false);

  // Check if user has completed tour and detect mobile
  useEffect(() => {
    const completed = localStorage.getItem(TOUR_STORAGE_KEY);
    setHasCompletedTour(completed === 'true');

    // Check if tour should continue from previous page
    const shouldContinue = sessionStorage.getItem(TOUR_CONTINUE_KEY);
    setShouldContinueTour(shouldContinue === 'true');

    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024); // lg breakpoint
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const startTour = () => {
    setIsTourActive(true);
  };

  const completeTour = () => {
    setIsTourActive(false);
    localStorage.setItem(TOUR_STORAGE_KEY, 'true');
    sessionStorage.removeItem(TOUR_CONTINUE_KEY); // Clear continue flag
    setHasCompletedTour(true);
    setShouldContinueTour(false);
  };

  const skipTour = () => {
    setIsTourActive(false);
    localStorage.setItem(TOUR_STORAGE_KEY, 'true');
    sessionStorage.removeItem(TOUR_CONTINUE_KEY); // Clear continue flag
    setHasCompletedTour(true);
    setShouldContinueTour(false);
  };

  const continueTour = () => {
    // Set flag to continue tour on next page
    sessionStorage.setItem(TOUR_CONTINUE_KEY, 'true');
    setShouldContinueTour(true);
    setIsTourActive(false);
  };

  const checkAndStartTour = () => {
    // Check if tour should continue from previous page
    const shouldContinue = sessionStorage.getItem(TOUR_CONTINUE_KEY);
    if (shouldContinue === 'true') {
      sessionStorage.removeItem(TOUR_CONTINUE_KEY);
      setShouldContinueTour(false);
      // Small delay to ensure page is loaded
      setTimeout(() => {
        setIsTourActive(true);
      }, 500);
    }
  };

  const resetTour = () => {
    localStorage.removeItem(TOUR_STORAGE_KEY);
    setHasCompletedTour(false);
    setIsTourActive(true); // Immediately start the tour
  };

  return (
    <TourContext.Provider
      value={{
        isTourActive,
        hasCompletedTour,
        isMobile,
        shouldContinueTour,
        startTour,
        completeTour,
        skipTour,
        resetTour,
        continueTour,
        checkAndStartTour,
      }}
    >
      {children}
    </TourContext.Provider>
  );
}

export function useTour() {
  const context = useContext(TourContext);
  if (context === undefined) {
    throw new Error('useTour must be used within a TourProvider');
  }
  return context;
}
