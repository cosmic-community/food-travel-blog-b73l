export interface CosmicMediaItem {
  url: string;
  imgix_url: string;
}

export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, unknown>;
  type: string;
  created_at: string;
  modified_at: string;
}

export interface CategoryMetadata {
  description?: string;
  cover_image?: CosmicMediaItem;
}

export interface Category extends CosmicObject {
  type: 'categories';
  metadata: CategoryMetadata;
}

export interface AuthorMetadata {
  bio?: string;
  photo?: CosmicMediaItem;
  location?: string;
}

export interface Author extends CosmicObject {
  type: 'authors';
  metadata: AuthorMetadata;
}

export interface PostMetadata {
  excerpt?: string;
  content?: string;
  featured_image?: CosmicMediaItem;
  author?: Author;
  category?: Category;
}

export interface Post extends CosmicObject {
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