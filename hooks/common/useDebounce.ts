/**
 * useDebounce Hook
 *
 * Debounces a value by delaying updates
 */

import { DURATIONS_CONFIG } from '@/config/env';
import { useEffect, useState } from 'react';

export function useDebounce<T>(value: T, delay: number = DURATIONS_CONFIG.DEBOUNCE): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}
