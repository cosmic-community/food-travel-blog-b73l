export interface CosmicMediaItem {
  url: string;
  imgix_url: string;
}

export interface CosmicObject<M = Record<string, unknown>> {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: M;
  type: string;
  created_at: string;
  modified_at: string;
}

export interface CategoryMetadata {
  description?: string;
  cover_image?: CosmicMediaItem;
  [key: string]: unknown;
}

export interface Category extends CosmicObject<CategoryMetadata> {
  type: 'categories';
  metadata: CategoryMetadata;
}

export interface AuthorMetadata {
  bio?: string;
  photo?: CosmicMediaItem;
  location?: string;
  [key: string]: unknown;
}

export interface Author extends CosmicObject<AuthorMetadata> {
  type: 'authors';
  metadata: AuthorMetadata;
}

export interface PostMetadata {
  excerpt?: string;
  content?: string;
  featured_image?: CosmicMediaItem;
  author?: Author;
  category?: Category;
  [key: string]: unknown;
}

export interface Post extends CosmicObject<PostMetadata> {
  type: 'posts';
  metadata: PostMetadata;
}

export interface CosmicResponse<T> {
  objects: T[];
  total: number;
  limit?: number;
  skip?: number;
}

export function isPost(obj: CosmicObject): obj is Post {
  return obj.type === 'posts';
}

export function isCategory(obj: CosmicObject): obj is Category {
  return obj.type === 'categories';
}

export function isAuthor(obj: CosmicObject): obj is Author {
  return obj.type === 'authors';
}