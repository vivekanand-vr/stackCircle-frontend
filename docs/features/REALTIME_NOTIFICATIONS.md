# Real-time Notifications with Smart Polling

## Overview

The application implements a hybrid notification system that combines **WebSocket** (Socket.IO) for real-time updates with an intelligent **polling fallback** mechanism, ensuring users never miss notifications regardless of connection status.

## How It Works

### Primary Method: WebSocket (Socket.IO)

- Real-time bidirectional communication via Socket.IO
- Instant notification delivery with zero polling overhead
- Automatic reconnection with max 3 attempts
- Connection status indicator in UI
- Can be enabled/disabled via environment configuration

### Fallback Method: Smart Polling

When WebSocket is unavailable, the system automatically activates smart polling:

**Activation Triggers:**

- WebSocket is disabled in configuration
- WebSocket connection fails or disconnects
- Maximum reconnection attempts exceeded

**Intelligence Features:**

1. **Page Visibility API Integration**
   - Automatically pauses polling when browser tab is hidden
   - Resumes polling when tab becomes visible
   - Refetches unread count immediately on tab focus
   - Saves bandwidth and reduces server load

2. **Efficient Polling**
   - Polls unread count only (not full notification list)
   - Default interval: 3 minutes (configurable)
   - Zero overhead when WebSocket is active
   - Minimal impact on performance

3. **Seamless Transitions**
   - Switches to polling if WebSocket drops
   - Returns to WebSocket when connection restored
   - No user intervention required

## Configuration

Notifications system can be configured in `config/env.ts`:

```typescript
// WebSocket Configuration
SOCKET_CONFIG: {
  ENABLED: true,                    // Enable/disable WebSocket
  RECONNECTION_ATTEMPTS: 3,         // Max reconnection tries
  TIMEOUT: 10000,                   // Connection timeout (ms)
}

// Polling Configuration
NOTIFICATION_POLLING_CONFIG: {
  ENABLED: true,                    // Enable/disable polling fallback
  INTERVAL: 3 * 60 * 1000,          // Poll every 3 minutes
  PAUSE_WHEN_HIDDEN: true,          // Pause when tab hidden
  REFETCH_ON_VISIBLE: true,         // Refetch when tab visible
}
```

## User Experience

### What Users See

- **Real-time badge updates** showing unread count
- **Instant notifications** in dropdown (WebSocket mode)
- **Periodic updates** every 3 minutes (polling mode)
- **Connection indicator** showing WebSocket status
- **Toast notifications** for new messages

### Notification Actions

Users can:

- View notifications in dropdown
- Mark individual notifications as read/unread
- Mark all notifications as read
- Delete individual notifications
- Delete all read notifications
- Click to navigate to related content

## Notification Types

The system supports these notification types:

- **`FOLLOW`** - Someone followed you
- **`POST_LIKE`** - Someone liked your post
- **`POST_COMMENT`** - Someone commented on your post
- **`COMMENT_REPLY`** - Someone replied to your comment
- **`COMMENT_LIKE`** - Someone liked your comment
- **`SYSTEM_ANNOUNCEMENT`** - Platform-wide announcements

## Benefits

### For Users

- ✅ Never miss important notifications
- ✅ Real-time updates when available
- ✅ Graceful degradation to polling
- ✅ No battery drain from aggressive polling
- ✅ Works reliably across different network conditions

### For System

- ✅ Reduced server load (intelligent polling)
- ✅ Bandwidth efficient (polls count only)
- ✅ Scalable architecture
- ✅ Automatic failover mechanism
- ✅ Configurable for different environments

## Technical Implementation

### Hook: `useNotifications`

Located in `hooks/notifications/useNotifications.ts`

**Key Features:**

- Manages notification state and operations
- Listens to WebSocket events
- Implements smart polling logic
- Handles Page Visibility API
- Provides CRUD operations for notifications

**API Methods:**

```typescript
const {
  notifications, // Array of notifications
  unreadCount, // Number of unread notifications
  isLoading, // Loading state
  fetchNotifications, // Fetch notification list
  markAsRead, // Mark single as read
  markAllAsRead, // Mark all as read
  deleteNotification, // Delete single notification
  deleteAllRead, // Delete all read notifications
  refreshUnreadCount, // Refresh unread count
} = useNotifications();
```

### Context: `NotificationContext`

Located in `lib/context/NotificationContext.tsx`

**Provides:**

- WebSocket connection management
- Global unread count state
- Real-time event handlers
- Connection status

## Best Practices

### When to Use Each Method

**Use WebSocket when:**

- Real-time updates are critical
- Server supports Socket.IO
- Low latency is important
- Multiple concurrent users

**Use Polling when:**

- WebSocket is unavailable
- Firewall restrictions
- Simplified infrastructure
- Less frequent updates acceptable

### Performance Tips

1. **Adjust polling interval** based on your needs:
   - High activity: 1-2 minutes
   - Medium activity: 3-5 minutes (default)
   - Low activity: 5-10 minutes

2. **Enable visibility API** to save resources:

   ```typescript
   PAUSE_WHEN_HIDDEN: true;
   REFETCH_ON_VISIBLE: true;
   ```

3. **Monitor WebSocket health** and adjust reconnection attempts

## Troubleshooting

### Notifications Not Updating?

1. Check WebSocket connection indicator
2. Verify polling is enabled in config
3. Check browser console for errors
4. Ensure backend WebSocket server is running

### Too Frequent Polling?

1. Increase `INTERVAL` in config
2. Verify WebSocket is working properly
3. Check if multiple instances are polling

### Missing Notifications?

1. Check notification permissions
2. Verify user is authenticated
3. Ensure backend is sending events correctly
4. Check browser notification settings

## Future Enhancements

Potential improvements:

- [ ] Push notifications (browser API)
- [ ] Notification sound preferences
- [ ] Granular notification type filtering
- [ ] Notification history pagination
- [ ] Exponential backoff for polling
- [ ] Notification grouping/threading
