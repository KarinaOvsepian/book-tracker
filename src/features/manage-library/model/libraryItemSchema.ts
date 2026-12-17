import { z } from 'zod';
import { READING_STATUS, REVIEW_LIMITS } from '@/entities/library-item';

export const libraryItemSchema = z
  .object({
    status: z.enum([READING_STATUS.WANT_TO_READ, READING_STATUS.READING, READING_STATUS.COMPLETED]),
    rating: z.union([
      z.number().int().min(REVIEW_LIMITS.MIN_RATING).max(REVIEW_LIMITS.MAX_RATING),
      z.null(),
    ]),
    note: z
      .string()
      .max(
        REVIEW_LIMITS.MAX_NOTE_LENGTH,
        `Максимальна довжина нотатки — ${REVIEW_LIMITS.MAX_NOTE_LENGTH} символів`
      ),
  })
  .superRefine((values, ctx) => {
    if (values.status === READING_STATUS.COMPLETED && values.rating === null) {
      ctx.addIssue({
        code: 'custom',
        path: ['rating'],
        message: 'Для прочитаної книги обов’язково вкажіть оцінку',
      });
    }
  });

export type LibraryItemFormValues = z.infer<typeof libraryItemSchema>;
