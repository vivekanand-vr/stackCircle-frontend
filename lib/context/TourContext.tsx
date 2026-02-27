/**
 * Tour Context
 * Provides global tour state management across the application
 */

'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

const TOUR_STORAGE_KEY = 'stackcircle_tour_completed';

interface TourContextType {
  isTourActive: boolean;
  hasCompletedTour: boolean;
  isMobile: boolean;
  startTour: () => void;
  completeTour: () => void;
  skipTour: () => void;
  resetTour: () => void;
}

const TourContext = createContext<TourContextType | undefined>(undefined);

export function TourProvider({ children }: { children: ReactNode }) {
  const [isTourActive, setIsTourActive] = useState(false);
  const [hasCompletedTour, setHasCompletedTour] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  // Check if user has completed tour and detect mobile
  useEffect(() => {
    const completed = localStorage.getItem(TOUR_STORAGE_KEY);
    setHasCompletedTour(completed === 'true');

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
    setHasCompletedTour(true);
  };

  const skipTour = () => {
    setIsTourActive(false);
    localStorage.setItem(TOUR_STORAGE_KEY, 'true');
    setHasCompletedTour(true);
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
        startTour,
        completeTour,
        skipTour,
        resetTour,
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
