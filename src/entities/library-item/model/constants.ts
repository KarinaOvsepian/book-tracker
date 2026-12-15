export const READING_STATUS = {
  WANT_TO_READ: 'want_to_read',
  READING: 'reading',
  COMPLETED: 'completed',
} as const;

export const REVIEW_LIMITS = {
  MIN_RATING: 1,
  MAX_RATING: 10,
  MAX_NOTE_LENGTH: 500,
} as const;
