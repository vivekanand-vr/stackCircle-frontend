/**
 * Mention Utilities
 *
 * Helper functions for detecting and handling user mentions in text
 */

/**
 * Interface for mention position and query
 */
export interface MentionTrigger {
  /** Starting position of the "@" symbol */
  startPos: number;
  /** Search query after "@" (without the @) */
  query: string;
  /** Whether the mention should trigger dropdown */
  shouldShow: boolean;
  /** Whether query length meets search threshold */
  readyForSearch: boolean;
}

/**
 * Detects if user is currently typing a mention and returns position + query
 *
 * @param text - The full text content
 * @param cursorPos - Current cursor position
 * @param minChars - Minimum characters required after @ to trigger search
 * @returns MentionTrigger object with mention details
 *
 * @example
 * const text = "Hello @joh";
 * const cursor = 10;
 * const result = detectMentionTrigger(text, cursor, 2);
 * // { startPos: 6, query: "joh", shouldShow: true }
 */
export function detectMentionTrigger(
  text: string,
  cursorPos: number,
  minChars: number = 2
): MentionTrigger {
  const beforeCursor = text.substring(0, cursorPos);

  // Find the last @ symbol before cursor
  const lastAtIndex = beforeCursor.lastIndexOf('@');

  // No @ found
  if (lastAtIndex === -1) {
    return { startPos: -1, query: '', shouldShow: false, readyForSearch: false };
  }

  // Check if there's a space between @ and cursor (no space allowed)
  const afterAt = beforeCursor.substring(lastAtIndex + 1);
  if (afterAt.includes(' ')) {
    return { startPos: -1, query: '', shouldShow: false, readyForSearch: false };
  }

  // Check if @ is at start or has whitespace/newline before it
  const beforeAt = lastAtIndex > 0 ? beforeCursor[lastAtIndex - 1] : ' ';
  if (beforeAt !== ' ' && beforeAt !== '\n' && lastAtIndex !== 0) {
    return { startPos: -1, query: '', shouldShow: false, readyForSearch: false };
  }

  const query = afterAt;

  // Show dropdown as soon as @ is typed (valid context), but only search once minChars reached
  const shouldShow = true;
  const readyForSearch = query.length >= minChars;

  return {
    startPos: lastAtIndex,
    query,
    shouldShow,
    readyForSearch,
  };
}

/**
 * Inserts a username mention at the current mention position
 *
 * @param text - Original text
 * @param mentionStart - Starting position of "@"
 * @param currentQuery - Current query being replaced
 * @param username - Username to insert
 * @returns Updated text with completed mention
 *
 * @example
 * insertMention("Hello @joh", 6, "joh", "john_doe")
 * // Returns: "Hello @john_doe "
 */
export function insertMention(
  text: string,
  mentionStart: number,
  currentQuery: string,
  username: string
): string {
  const before = text.substring(0, mentionStart);
  const after = text.substring(mentionStart + 1 + currentQuery.length);

  // Add @ symbol and space after username
  return `${before}@${username} ${after}`;
}

/**
 * Calculates new cursor position after inserting mention
 *
 * @param mentionStart - Starting position of "@"
 * @param username - Username that was inserted
 * @returns New cursor position (after username + space)
 */
export function getNewCursorPosition(mentionStart: number, username: string): number {
  // Position after: @ + username + space
  return mentionStart + 1 + username.length + 1;
}

/**
 * Extracts all mentioned usernames from text
 *
 * @param text - Text to extract mentions from
 * @returns Array of mentioned usernames (without @ symbol)
 *
 * @example
 * extractMentions("Hey @john_doe and @jane_smith!")
 * // Returns: ["john_doe", "jane_smith"]
 */
export function extractMentions(text: string): string[] {
  // Match @username pattern (alphanumeric, underscore, hyphen)
  const mentionRegex = /@([a-zA-Z0-9_-]+)/g;
  const mentions: string[] = [];
  let match;

  while ((match = mentionRegex.exec(text)) !== null) {
    mentions.push(match[1]);
  }

  return mentions;
}

/**
 * Validates if a string is a valid username format
 *
 * @param username - Username to validate
 * @returns True if valid username format
 */
export function isValidUsername(username: string): boolean {
  // Username: 3-30 chars, alphanumeric, underscore, hyphen
  const usernameRegex = /^[a-zA-Z0-9_-]{3,30}$/;
  return usernameRegex.test(username);
}
