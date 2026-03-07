/**
 * useAnnouncementModal Hook
 * Global state management for system announcement modal
 */

import { useState } from 'react';
import { type Notification } from '@/lib/types/notification.types';

// Global state to share across all hook instances
let globalAnnouncement: Notification | null = null;
let globalIsOpen = false;
let listeners: Array<() => void> = [];

const notifyListeners = () => {
  listeners.forEach((listener) => listener());
};

export function useAnnouncementModal() {
  const [, forceUpdate] = useState({});

  // Subscribe to changes
  const subscribe = () => {
    const listener = () => forceUpdate({});
    listeners.push(listener);
    return () => {
      listeners = listeners.filter((l) => l !== listener);
    };
  };

  // Open announcement modal
  const openAnnouncement = (notification: Notification) => {
    globalAnnouncement = notification;
    globalIsOpen = true;
    notifyListeners();
  };

  // Close announcement modal
  const closeAnnouncement = () => {
    globalIsOpen = false;
    notifyListeners();
    // Clear after animation
    setTimeout(() => {
      globalAnnouncement = null;
      notifyListeners();
    }, 200);
  };

  return {
    selectedAnnouncement: globalAnnouncement,
    isOpen: globalIsOpen,
    openAnnouncement,
    closeAnnouncement,
    subscribe,
  };
}
