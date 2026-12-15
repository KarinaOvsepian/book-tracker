export interface BookSearchItemDto {
  key: string;
  title: string;
  author_name?: string[];
  author_key?: string[];
  first_publish_year?: number;
  cover_i?: number;
}

export interface BookSearchResponseDto {
  start: number;
  numFound?: number;
  num_found?: number;
  docs: BookSearchItemDto[];
}

export interface BookWorkAuthorRoleDto {
  author?: { key: string };
  type?: { key: string };
}

export interface BookWorkDetailsDto {
  key: string;
  title: string;
  description?: string | { type?: string; value: string };
  covers?: number[];
  subjects?: string[];
  first_publish_date?: string;
  authors?: BookWorkAuthorRoleDto[];
}
