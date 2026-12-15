import { httpClient } from '@/shared';

import { mapAuthorDtoToAuthor, normalizeAuthorId } from './mappers';
import type { AuthorDto } from '../model/dto';
import type { Author } from '../model/types';

async function getAuthorById(authorId: string, signal?: AbortSignal): Promise<Author> {
  const normalizedAuthorId = normalizeAuthorId(authorId);

  const dto = await httpClient.get<AuthorDto>(`/authors/${normalizedAuthorId}.json`, { signal });

  return mapAuthorDtoToAuthor(dto);
}

async function getAuthorsByIds(
  authorIds: readonly string[],
  signal?: AbortSignal
): Promise<Author[]> {
  const results = await Promise.allSettled(
    authorIds.map((authorId) => getAuthorById(authorId, signal))
  );

  return results.flatMap((result) => (result.status === 'fulfilled' ? [result.value] : []));
}

export const authorRepository = {
  getAuthorById,
  getAuthorsByIds,
};
