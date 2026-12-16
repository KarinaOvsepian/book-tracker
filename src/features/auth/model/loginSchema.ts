import { z } from 'zod';
import { AUTH_VALIDATION } from './constants';

export const loginSchema = z.object({
    name: z
        .string()
        .trim()
        .min(
            AUTH_VALIDATION.NAME_MIN_LENGTH,
            `Імʼя має містити щонайменше ${AUTH_VALIDATION.NAME_MIN_LENGTH} символи`
        )
        .max(
            AUTH_VALIDATION.NAME_MAX_LENGTH,
            `Імʼя не повинно перевищувати ${AUTH_VALIDATION.NAME_MAX_LENGTH} символів`
        ),
    email: z.string().trim().email('Введіть коректну електронну адресу'),
    password: z
        .string()
        .min(
            AUTH_VALIDATION.PASSWORD_MIN_LENGTH,
            `Пароль має містити щонайменше ${AUTH_VALIDATION.PASSWORD_MIN_LENGTH} символів`
        )
        .max(
            AUTH_VALIDATION.PASSWORD_MAX_LENGTH,
            `Пароль не повинен перевищувати ${AUTH_VALIDATION.PASSWORD_MAX_LENGTH} символів`
        ),
});

export type LoginFormValues = z.infer<typeof loginSchema>;