/**
 * useTour Hook
 * Manages guided tour state and provides tour steps
 */

import { useState, useEffect } from 'react';

const TOUR_STORAGE_KEY = 'stackcircle_tour_completed';

export function useTour() {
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
    setIsTourActive(true);
  };

  return {
    isTourActive,
    hasCompletedTour,
    isMobile,
    startTour,
    completeTour,
    skipTour,
    resetTour,
  };
}
