import { httpClient, PAGINATION_CONFIG } from '@/shared';
import { BOOK_ENDPOINTS, BOOK_SEARCH, BOOK_SORT } from '../model/constants';
import type { BookSearchResponseDto, BookWorkDetailsDto } from '../model/dto';
import type { BookDetails, BookSearchResult, SearchBooksParams } from '../model/types';
import { mapBookDetails, mapBookSearchResult } from './mappers';

export const bookRepository = {
  async searchBooks({
    query,
    page = PAGINATION_CONFIG.DEFAULT_PAGE,
    limit = PAGINATION_CONFIG.DEFAULT_LIMIT,
    sort = BOOK_SORT.RELEVANCE,
    signal,
  }: SearchBooksParams): Promise<BookSearchResult> {
    const dto = await httpClient.get<BookSearchResponseDto>(BOOK_ENDPOINTS.SEARCH, {
      params: {
        q: query.trim() || BOOK_SEARCH.DEFAULT_QUERY,
        page,
        limit,
        fields: BOOK_SEARCH.FIELDS,
        sort: sort === BOOK_SORT.RELEVANCE ? undefined : sort,
      },
      signal,
    });

    return mapBookSearchResult(dto, page, limit);
  },

  async getBookByWorkId(workId: string, signal?: AbortSignal): Promise<BookDetails> {
    const dto = await httpClient.get<BookWorkDetailsDto>(
      `${BOOK_ENDPOINTS.WORKS}/${encodeURIComponent(workId)}.json`,
      { signal }
    );

    return mapBookDetails(dto);
  },
};
