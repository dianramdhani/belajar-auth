export const Role = {
  READER: 'reader',
  JOURNALIST: 'journalist',
  EDITOR: 'editor',
} as const;

export type Role = (typeof Role)[keyof typeof Role];

export interface User {
  id: string;
  email: string;
  name: string;
  role: Role;
  avatarUrl?: string;
  createdAt: string;
}

export interface Article {
  id: string;
  title: string;
  content: string;
  excerpt: string;
  status: 'draft' | 'pending' | 'published' | 'rejected';
  categoryId: string;
  category: Category;
  authorId: string;
  author: User;
  viewCount: number;
  publishedAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
}

export interface Bookmark {
  id: string;
  userId: string;
  articleId: string;
  article: Article;
  createdAt: string;
}

export interface ReadingHistory {
  id: string;
  userId: string;
  articleId: string;
  article: Article;
  viewedAt: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  password: string;
  name: string;
  role: Role;
}

export interface AuthResponse {
  user: User;
  token: string;
}

// Permission matrix - mudah untuk extend dengan role baru
export const PERMISSIONS: Record<Role, string[]> = {
  reader: ['read:article', 'bookmark:article', 'manage:profile'],
  journalist: [
    'read:article',
    'bookmark:article',
    'manage:profile',
    'create:article',
    'edit:own_article',
    'delete:own_article',
    'view:own_analytics',
  ],
  editor: [
    'read:article',
    'bookmark:article',
    'manage:profile',
    'create:article',
    'edit:any_article',
    'delete:any_article',
    'approve:article',
    'reject:article',
    'manage:category',
    'view:all_analytics',
  ],
};
