import { useEffect, RefObject } from 'react';

/**
 * Hook that handles clicks outside of the passed ref element
 * @param ref - Reference to the element to detect outside clicks (or array of refs)
 * @param handler - Callback function to execute when clicking outside
 * @param enabled - Whether the hook is active (default: true)
 */
export function useOnClickOutside(
  ref: RefObject<any> | RefObject<any>[],
  handler: (event: MouseEvent | TouchEvent) => void,
  enabled: boolean = true
): void {
  useEffect(() => {
    if (!enabled) return;

    const handleClickOutside = (event: MouseEvent | TouchEvent) => {
      const refs = Array.isArray(ref) ? ref : [ref];

      // Check if click is outside all provided refs
      const isOutside = refs.every((r) => r.current && !r.current.contains(event.target as Node));

      if (isOutside) {
        handler(event);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, [ref, handler, enabled]);
}
