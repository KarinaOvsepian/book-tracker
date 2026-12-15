import { API_CONFIG } from '@/shared';
import { COVER_SIZE, OPEN_LIBRARY_KEY_PREFIX, type CoverSize } from '../model/constants';
import type { BookSearchItemDto, BookSearchResponseDto, BookWorkDetailsDto } from '../model/dto';
import type { Book, BookDetails, BookSearchResult } from '../model/types';

function stripPrefix(key: string, prefix: string): string {
  return key.startsWith(prefix) ? key.slice(prefix.length) : key;
}

export function buildCoverUrl(
  coverId: number | undefined,
  size: CoverSize = COVER_SIZE.MEDIUM
): string | null {
  if (coverId === undefined || coverId <= 0) {
    return null;
  }

  return `${API_CONFIG.OPEN_LIBRARY_COVERS_URL}/b/id/${coverId}-${size}.jpg`;
}

function normalizeDescription(description: BookWorkDetailsDto['description']): string {
  if (!description) {
    return '';
  }

  return typeof description === 'string' ? description : description.value;
}

export function mapBook(dto: BookSearchItemDto): Book {
  return {
    workId: stripPrefix(dto.key, OPEN_LIBRARY_KEY_PREFIX.WORK),
    title: dto.title,
    authorNames: dto.author_name ?? [],
    authorIds: (dto.author_key ?? []).map((key) =>
      stripPrefix(key, OPEN_LIBRARY_KEY_PREFIX.AUTHOR)
    ),
    firstPublishYear: dto.first_publish_year ?? null,
    coverUrl: buildCoverUrl(dto.cover_i),
  };
}

export function mapBookSearchResult(
  dto: BookSearchResponseDto,
  page: number,
  limit: number
): BookSearchResult {
  const total = dto.numFound ?? dto.num_found ?? 0;

  return {
    items: dto.docs.map(mapBook),
    total,
    page,
    totalPages: Math.ceil(total / limit),
  };
}

export function mapBookDetails(dto: BookWorkDetailsDto): BookDetails {
  const authorIds = (dto.authors ?? [])
    .map((role) => role.author?.key)
    .filter((key): key is string => key !== undefined)
    .map((key) => stripPrefix(key, OPEN_LIBRARY_KEY_PREFIX.AUTHOR));

  const coverId = (dto.covers ?? []).find((id) => id > 0);

  return {
    workId: stripPrefix(dto.key, OPEN_LIBRARY_KEY_PREFIX.WORK),
    title: dto.title.trim(),
    description: normalizeDescription(dto.description),
    subjects: dto.subjects ?? [],
    authorIds,
    firstPublishDate: dto.first_publish_date ?? null,
    coverUrl: buildCoverUrl(coverId, COVER_SIZE.LARGE),
  };
}
