import { httpClient } from '@/shared';

import { mapAuthorDtoToAuthor, normalizeAuthorId } from './mappers';
import { AUTHOR_ENDPOINTS } from '../model/constants';
import type { AuthorDto } from '../model/dto';
import type { Author } from '../model/types';

async function getAuthorById(authorId: string, signal?: AbortSignal): Promise<Author> {
  const normalizedAuthorId = normalizeAuthorId(authorId);

  const dto = await httpClient.get<AuthorDto>(
    `${AUTHOR_ENDPOINTS.AUTHORS}/${normalizedAuthorId}.json`,
    { signal }
  );

  return mapAuthorDtoToAuthor(dto);
}

async function getAuthorsByIds(
  authorIds: readonly string[],
  signal?: AbortSignal
): Promise<Author[]> {
  if (signal?.aborted) {
    throw signal.reason ?? new DOMException('The operation was aborted', 'AbortError');
  }

  const results = await Promise.allSettled(
    authorIds.map((authorId) => getAuthorById(authorId, signal))
  );

  if (signal?.aborted) {
    throw signal.reason ?? new DOMException('The operation was aborted', 'AbortError');
  }

  const authors = results.flatMap((result) =>
    result.status === 'fulfilled' ? [result.value] : []
  );
  const failure = results.find((result) => result.status === 'rejected');

  if (authorIds.length > 0 && authors.length === 0 && failure?.status === 'rejected') {
    throw failure.reason;
  }

  return authors;
}

export const authorRepository = {
  getAuthorById,
  getAuthorsByIds,
};
