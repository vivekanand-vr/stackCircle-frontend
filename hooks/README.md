# Custom Hooks

This directory contains custom React hooks that encapsulate business logic and state management.

## Architecture

Custom hooks follow these principles:

1. **Separation of Concerns**: Business logic is separated from UI components
2. **Reusability**: Hooks can be reused across different components
3. **Testability**: Logic can be tested independently from UI
4. **Clean Code**: Components remain clean and focused on rendering

## Available Hooks

### `useProfile`

Manages all profile page state and logic including:

- **User Authentication**: Handles authentication state and redirects
- **Stats Management**: Fetches and manages user statistics
- **Profile Editing**: Manages edit modal state and form data
- **Image Upload**: Handles profile image upload and deletion
- **Form Management**: Manages form inputs, validation, and submission

#### Usage

```tsx
import { useProfile } from '@/hooks/useProfile';

function ProfilePage() {
  const {
    user,
    isAuthLoading,
    stats,
    isLoadingStats,
    formData,
    handleEditProfile,
    handleSaveProfile,
    // ... other state and handlers
  } = useProfile();

  // Use the state and handlers in your component
}
```

#### Returns

**Auth State:**

- `user` - Current authenticated user
- `isAuthenticated` - Authentication status
- `isAuthLoading` - Loading state for authentication

**Stats State:**

- `stats` - User statistics (posts, comments, likes)
- `isLoadingStats` - Loading state for stats
- `statsError` - Error message if stats fetch fails

**Modal State:**

- `isEditModalOpen` - Edit modal visibility
- `isSaving` - Save operation in progress
- `isUploadingImage` - Image upload in progress

**Form State:**

- `formData` - Current form data
- `skillInput` - Current skill input value
- `setSkillInput` - Setter for skill input
- `imagePreview` - Preview URL for profile image

**Handlers:**

- `handleSettingClick(settingId)` - Settings navigation handler
- `handleEditProfile()` - Opens edit modal with user data
- `handleCloseModal()` - Closes edit modal
- `handleInputChange(field, value)` - Form input change handler
- `handleAddSkill()` - Adds a skill to the list
- `handleRemoveSkill(index)` - Removes a skill from the list
- `handleImageUpload(e)` - Handles profile image upload
- `handleImageDelete()` - Handles profile image deletion
- `handleSaveProfile(e)` - Saves profile changes

## Creating New Hooks

When creating a new hook:

1. Create a new file in this directory: `useYourHook.ts`
2. Export the hook function with a descriptive name
3. Document the hook's purpose, usage, and return values
4. Export the hook from `index.ts` for easier imports
5. Follow the existing patterns for state management and error handling

### Example Structure

```typescript
import { useState, useEffect } from 'react';

export function useYourHook() {
  const [state, setState] = useState(initialValue);

  useEffect(() => {
    // Side effects
  }, [dependencies]);

  const handleAction = () => {
    // Handler logic
  };

  return {
    state,
    handleAction,
  };
}
```

## Best Practices

1. **Single Responsibility**: Each hook should have a clear, single purpose
2. **Dependency Management**: Carefully manage useEffect dependencies
3. **Error Handling**: Always handle errors gracefully
4. **Type Safety**: Use TypeScript for type safety
5. **Documentation**: Document complex logic and edge cases
6. **Testing**: Write tests for hooks using @testing-library/react-hooks
