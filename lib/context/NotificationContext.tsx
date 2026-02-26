/**
 * Notification Context
 *
 * Provides WebSocket connection for real-time notifications
 */

'use client';

import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import { io, Socket } from 'socket.io-client';
import { useAuth } from '@/lib/context/AuthContext';
import { SOCKET_CONFIG, STORAGE_KEYS, FEATURES } from '@/config/env';
import type { Notification } from '@/lib/types/notification.types';

interface NotificationContextType {
  socket: Socket | null;
  isConnected: boolean;
  isEnabled: boolean;
  connectionError: string | null;
  unreadCount: number;
  setUnreadCount: React.Dispatch<React.SetStateAction<number>>;
  onNotificationReceived: (callback: (notification: Notification) => void) => void;
  offNotificationReceived: (callback: (notification: Notification) => void) => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

interface NotificationProviderProps {
  children: React.ReactNode;
}

export function NotificationProvider({ children }: NotificationProviderProps) {
  const { user, isAuthenticated } = useAuth();
  const [socket, setSocket] = useState<Socket | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [connectionError, setConnectionError] = useState<string | null>(null);
  const [unreadCount, setUnreadCount] = useState(0);
  const notificationCallbacksRef = useRef<Set<(notification: Notification) => void>>(new Set());
  const reconnectAttemptsRef = useRef(0);
  const hasLoggedDisabledRef = useRef(false);

  // Initialize socket connection when authenticated
  useEffect(() => {
    // Check if WebSocket is enabled
    if (!FEATURES.WEBSOCKET_NOTIFICATIONS) {
      if (!hasLoggedDisabledRef.current) {
        console.log('ℹ️ WebSocket notifications are disabled in configuration');
        hasLoggedDisabledRef.current = true;
      }
      return;
    }

    if (!isAuthenticated || !user) {
      // Disconnect socket if user logs out
      if (socket) {
        console.log('🔌 Disconnecting socket (user logged out)');
        socket.disconnect();
        setSocket(null);
        setIsConnected(false);
        setConnectionError(null);
      }
      reconnectAttemptsRef.current = 0;
      return;
    }

    // Get token from localStorage
    const token =
      typeof window !== 'undefined' ? localStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN) : null;

    if (!token) {
      console.warn('⚠️ No token available for socket connection');
      setConnectionError('No authentication token available');
      return;
    }

    console.log('🔌 Initializing WebSocket connection...');
    console.log('📍 URL:', SOCKET_CONFIG.URL);
    console.log('🔄 Max reconnection attempts:', SOCKET_CONFIG.RECONNECTION_ATTEMPTS);

    // Create socket connection
    const newSocket = io(SOCKET_CONFIG.URL, {
      auth: {
        token,
      },
      transports: [...SOCKET_CONFIG.TRANSPORTS],
      reconnection: SOCKET_CONFIG.RECONNECTION,
      reconnectionDelay: SOCKET_CONFIG.RECONNECTION_DELAY,
      reconnectionDelayMax: SOCKET_CONFIG.RECONNECTION_DELAY_MAX,
      reconnectionAttempts: SOCKET_CONFIG.RECONNECTION_ATTEMPTS,
      timeout: SOCKET_CONFIG.TIMEOUT,
    });

    // Connection event handlers
    newSocket.on('connect', () => {
      console.log('✅ WebSocket connected successfully!');
      console.log('🆔 Socket ID:', newSocket.id);
      setIsConnected(true);
      setConnectionError(null);
      reconnectAttemptsRef.current = 0; // Reset counter on successful connection
    });

    newSocket.on('connected', (data) => {
      console.log('✅ WebSocket authenticated:', data);
    });

    newSocket.on('disconnect', (reason) => {
      console.log('❌ WebSocket disconnected:', reason);
      setIsConnected(false);

      if (reason === 'io server disconnect') {
        // Server disconnected, won't auto-reconnect
        setConnectionError('Disconnected by server');
        console.warn('⚠️ Server disconnected the socket. Please refresh or re-login.');
      } else if (reason === 'io client disconnect') {
        // Client disconnected manually
        setConnectionError(null);
      } else {
        // Other disconnection reasons (transport close, etc.)
        setConnectionError('Connection lost');
      }
    });

    newSocket.on('connect_error', (error) => {
      reconnectAttemptsRef.current += 1;
      console.error(
        `❌ WebSocket connection error (attempt ${reconnectAttemptsRef.current}/${SOCKET_CONFIG.RECONNECTION_ATTEMPTS}):`,
        error.message
      );

      setConnectionError(error.message || 'Connection failed');

      // If max attempts reached, stop trying
      if (reconnectAttemptsRef.current >= SOCKET_CONFIG.RECONNECTION_ATTEMPTS) {
        console.error('🛑 Max reconnection attempts reached. Stopping reconnection.');
        console.log('💡 Please check if the backend server is running and refresh the page.');
        newSocket.disconnect();
        setConnectionError('Failed to connect after multiple attempts');
      }
    });

    newSocket.on('error', (error) => {
      console.error('❌ WebSocket error:', error);
      setConnectionError('Socket error occurred');
    });

    // Notification event handler
    newSocket.on('notification', (notification: Notification) => {
      console.log('🔔 New notification received:', notification);

      // Increment unread count
      setUnreadCount((prev) => prev + 1);

      // Call all registered callbacks
      notificationCallbacksRef.current.forEach((callback) => {
        callback(notification);
      });
    });

    setSocket(newSocket);

    // Cleanup on unmount
    return () => {
      console.log('🧹 Cleaning up WebSocket connection');
      newSocket.disconnect();
      reconnectAttemptsRef.current = 0;
      if (typeof window !== 'undefined') {
        (window as any).__socket__ = null;
      }
    };
  }, [isAuthenticated, user]);

  // Register notification callback
  const onNotificationReceived = useCallback((callback: (notification: Notification) => void) => {
    notificationCallbacksRef.current.add(callback);
  }, []);

  // Unregister notification callback
  const offNotificationReceived = useCallback((callback: (notification: Notification) => void) => {
    notificationCallbacksRef.current.delete(callback);
  }, []);

  const value: NotificationContextType = {
    socket,
    isConnected,
    isEnabled: FEATURES.WEBSOCKET_NOTIFICATIONS,
    connectionError,
    unreadCount,
    setUnreadCount,
    onNotificationReceived,
    offNotificationReceived,
  };

  return <NotificationContext.Provider value={value}>{children}</NotificationContext.Provider>;
}

export function useNotificationSocket() {
  const context = useContext(NotificationContext);
  if (context === undefined) {
    throw new Error('useNotificationSocket must be used within a NotificationProvider');
  }
  return context;
}
