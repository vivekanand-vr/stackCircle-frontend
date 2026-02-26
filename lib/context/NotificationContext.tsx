/**
 * Notification Context
 *
 * Provides WebSocket connection for real-time notifications
 */

'use client';

import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import { io, Socket } from 'socket.io-client';
import { useAuth } from '@/lib/context/AuthContext';
import { SOCKET_CONFIG, STORAGE_KEYS } from '@/config/env';
import type { Notification } from '@/lib/types/notification.types';

interface NotificationContextType {
  socket: Socket | null;
  isConnected: boolean;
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
  const [unreadCount, setUnreadCount] = useState(0);
  const notificationCallbacksRef = useRef<Set<(notification: Notification) => void>>(new Set());

  // Initialize socket connection when authenticated
  useEffect(() => {
    if (!isAuthenticated || !user) {
      // Disconnect socket if user logs out
      if (socket) {
        console.log('🔌 Disconnecting socket (user logged out)');
        socket.disconnect();
        setSocket(null);
        setIsConnected(false);
      }
      return;
    }

    // Get token from localStorage
    const token =
      typeof window !== 'undefined' ? localStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN) : null;

    if (!token) {
      console.warn('⚠️ No token available for socket connection');
      return;
    }

    console.log('🔌 Initializing Socket.IO connection...');
    console.log('📍 Socket URL:', SOCKET_CONFIG.URL);
    console.log('👤 User ID:', user.id);
    console.log('🔑 Token:', token.substring(0, 20) + '...');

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
    });

    // Connection event handlers
    newSocket.on('connect', () => {
      console.log('✅ Socket connected successfully!');
      console.log('🆔 Socket ID:', newSocket.id);
      console.log('🚀 Transport:', newSocket.io.engine.transport.name);
      setIsConnected(true);
    });

    newSocket.on('connected', (data) => {
      console.log('✅ Socket authenticated:', data);
    });

    newSocket.on('disconnect', (reason) => {
      console.log('❌ Socket disconnected:', reason);
      setIsConnected(false);
    });

    newSocket.on('connect_error', (error) => {
      console.error('❌ Socket connection error:', error.message);
      console.error('🔍 Error details:', error);
    });

    newSocket.on('error', (error) => {
      console.error('❌ Socket error:', error);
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

    // Test event handler
    newSocket.on('pong', (data) => {
      console.log('🏓 Pong received:', data);
    });

    setSocket(newSocket);

    // For debugging: expose socket to window
    if (typeof window !== 'undefined') {
      (window as any).__socket__ = newSocket;
      console.log('🔍 Socket exposed to window.__socket__ for debugging');
      console.log('💡 Test it with: window.testSocket()');
    }

    // Cleanup on unmount
    return () => {
      console.log('🧹 Cleaning up socket connection');
      newSocket.disconnect();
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

// Helper function to expose socket for debugging
if (typeof window !== 'undefined') {
  (window as any).testSocket = () => {
    const socket = (window as any).__socket__;
    if (!socket) {
      console.error('❌ Socket not initialized. Make sure you are logged in.');
      return;
    }
    
    console.log('🧪 Testing socket connection...');
    console.log('📊 Socket state:', {
      connected: socket.connected,
      id: socket.id,
      url: socket.io.uri,
    });
    
    if (socket.connected) {
      console.log('✅ Socket is connected! Sending ping...');
      socket.emit('ping', { test: true });
    } else {
      console.error('❌ Socket is not connected!');
    }
  };
}
