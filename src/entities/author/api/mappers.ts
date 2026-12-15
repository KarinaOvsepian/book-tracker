import { AUTHOR_CONFIG } from '../model/constants';
import type { AuthorDto } from '../model/dto';
import type { Author } from '../model/types';

export function normalizeAuthorId(authorId: string): string {
  return authorId
    .trim()
    .replace(/^\/authors\//, '')
    .replace(/\.json$/, '')
    .replace(/^\//, '');
}

function normalizeAuthorBio(bio: AuthorDto['bio']): string | null {
  if (typeof bio === 'string') {
    const normalized = bio.trim();
    return normalized || null;
  }

  const normalized = bio?.value.trim();
  return normalized || null;
}

export function mapAuthorDtoToAuthor(dto: AuthorDto): Author {
  const id = normalizeAuthorId(dto.key);
  const photoId = dto.photos?.find((id) => id > 0);
  const photoUrl = photoId
    ? `${AUTHOR_CONFIG.COVERS_BASE_URL}/a/id/${photoId}-${AUTHOR_CONFIG.PHOTO_SIZE}.jpg`
    : AUTHOR_CONFIG.PHOTO_FALLBACK_URL;

  return {
    id,
    name: dto.name.trim(),
    bio: normalizeAuthorBio(dto.bio),
    birthDate: dto.birth_date?.trim() || null,
    deathDate: dto.death_date?.trim() || null,
    photoUrl,
  };
}
