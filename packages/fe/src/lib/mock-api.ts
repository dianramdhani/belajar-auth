/**
 * Mock API Service
 * Simulates backend API calls using mock data
 * Replace with real API calls when backend is ready
 */

import type { 
  User, 
  Article, 
  Category, 
  LoginCredentials, 
  RegisterData, 
  AuthResponse,
  Bookmark,
  ReadingHistory 
} from '@/types';
import {
  mockUsers,
  mockArticles,
  mockCategories,
  getUserByEmail,
  getPublishedArticles,
  getPendingArticles,
  getArticlesByAuthor,
  getArticleById,
  getArticlesByCategory,
} from '@/data/mock-data';

// Simulate network delay
const delay = (ms: number = 500) => new Promise(resolve => setTimeout(resolve, ms));

// In-memory storage for dynamic data
const bookmarks: Bookmark[] = [];
let readingHistory: ReadingHistory[] = [];
const articles = [...mockArticles];

// Generate simple JWT-like token
const generateToken = (user: User): string => {
  return `mock-jwt-token-${user.id}-${Date.now()}`;
};

// Auth API
export const authApi = {
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    await delay();
    
    const user = getUserByEmail(credentials.email);
    
    if (!user || credentials.password !== 'password') {
      throw { 
        response: { 
          data: { 
            message: 'Invalid email or password. Try: reader@example.com / password' 
          } 
        } 
      };
    }
    
    return {
      user,
      token: generateToken(user),
    };
  },

  async register(data: RegisterData): Promise<AuthResponse> {
    await delay();
    
    const existingUser = getUserByEmail(data.email);
    if (existingUser) {
      throw {
        response: {
          data: {
            message: 'Email already registered'
          }
        }
      };
    }
    
    const newUser: User = {
      id: `user-${Date.now()}`,
      email: data.email,
      name: data.name,
      role: data.role,
      createdAt: new Date().toISOString(),
    };
    
    mockUsers.push(newUser);
    
    return {
      user: newUser,
      token: generateToken(newUser),
    };
  },

  async getCurrentUser(token: string): Promise<User | null> {
    await delay(200);
    
    // Extract user ID from token (simplified)
    const userId = token.split('-')[2];
    const user = mockUsers.find(u => u.id === userId);
    
    return user || null;
  },

  async logout(): Promise<void> {
    await delay(200);
    // In real app, invalidate token on server
  },
};

// Articles API
export const articlesApi = {
  async getAll(params?: { category?: string; limit?: number }): Promise<Article[]> {
    await delay();
    
    let result = getPublishedArticles();
    
    if (params?.category) {
      result = getArticlesByCategory(params.category);
    }
    
    if (params?.limit) {
      result = result.slice(0, params.limit);
    }
    
    return result;
  },

  async getById(id: string): Promise<Article> {
    await delay();
    
    const article = getArticleById(id);
    
    if (!article) {
      throw {
        response: {
          data: {
            message: 'Article not found'
          }
        }
      };
    }
    
    // Increment view count for published articles
    if (article.status === 'published') {
      article.viewCount += 1;
    }
    
    return article;
  },

  async getMyArticles(userId: string): Promise<Article[]> {
    await delay();
    return getArticlesByAuthor(userId);
  },

  async getPendingArticles(): Promise<Article[]> {
    await delay();
    return getPendingArticles();
  },

  async create(articleData: Partial<Article>, userId: string): Promise<Article> {
    await delay();
    
    const user = mockUsers.find(u => u.id === userId);
    if (!user) {
      throw {
        response: {
          data: {
            message: 'User not found'
          }
        }
      };
    }

    const category = mockCategories.find(c => c.id === articleData.categoryId);
    if (!category) {
      throw {
        response: {
          data: {
            message: 'Category not found'
          }
        }
      };
    }
    
    const newArticle: Article = {
      id: `article-${Date.now()}`,
      title: articleData.title || 'Untitled',
      content: articleData.content || '',
      excerpt: articleData.excerpt || articleData.content?.slice(0, 200) || '',
      status: articleData.status || 'draft',
      categoryId: articleData.categoryId || '',
      category,
      authorId: userId,
      author: user,
      viewCount: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    
    articles.push(newArticle);
    return newArticle;
  },

  async update(id: string, updates: Partial<Article>): Promise<Article> {
    await delay();
    
    const index = articles.findIndex(a => a.id === id);
    if (index === -1) {
      throw {
        response: {
          data: {
            message: 'Article not found'
          }
        }
      };
    }
    
    articles[index] = {
      ...articles[index],
      ...updates,
      updatedAt: new Date().toISOString(),
    };
    
    return articles[index];
  },

  async delete(id: string): Promise<void> {
    await delay();
    
    const index = articles.findIndex(a => a.id === id);
    if (index === -1) {
      throw {
        response: {
          data: {
            message: 'Article not found'
          }
        }
      };
    }
    
    articles.splice(index, 1);
  },
};

// Categories API
export const categoriesApi = {
  async getAll(): Promise<Category[]> {
    await delay();
    return mockCategories;
  },

  async create(categoryData: { name: string }): Promise<Category> {
    await delay();
    
    const newCategory: Category = {
      id: `cat-${Date.now()}`,
      name: categoryData.name,
      slug: categoryData.name.toLowerCase().replace(/\s+/g, '-'),
    };
    
    mockCategories.push(newCategory);
    return newCategory;
  },

  async delete(id: string): Promise<void> {
    await delay();
    
    const index = mockCategories.findIndex(c => c.id === id);
    if (index === -1) {
      throw {
        response: {
          data: {
            message: 'Category not found'
          }
        }
      };
    }
    
    mockCategories.splice(index, 1);
  },
};

// Bookmarks API
export const bookmarksApi = {
  async getAll(userId: string): Promise<Bookmark[]> {
    await delay();
    return bookmarks.filter(b => b.userId === userId);
  },

  async create(userId: string, articleId: string): Promise<Bookmark> {
    await delay();
    
    const exists = bookmarks.find(b => b.userId === userId && b.articleId === articleId);
    if (exists) {
      throw {
        response: {
          data: {
            message: 'Already bookmarked'
          }
        }
      };
    }
    
    const article = getArticleById(articleId);
    if (!article) {
      throw {
        response: {
          data: {
            message: 'Article not found'
          }
        }
      };
    }
    
    const bookmark: Bookmark = {
      id: `bookmark-${Date.now()}`,
      userId,
      articleId,
      article,
      createdAt: new Date().toISOString(),
    };
    
    bookmarks.push(bookmark);
    return bookmark;
  },

  async delete(userId: string, articleId: string): Promise<void> {
    await delay();
    
    const index = bookmarks.findIndex(b => b.userId === userId && b.articleId === articleId);
    if (index === -1) {
      throw {
        response: {
          data: {
            message: 'Bookmark not found'
          }
        }
      };
    }
    
    bookmarks.splice(index, 1);
  },
};

// Reading History API
export const readingHistoryApi = {
  async getAll(userId: string): Promise<ReadingHistory[]> {
    await delay();
    return readingHistory.filter(r => r.userId === userId);
  },

  async create(userId: string, articleId: string): Promise<ReadingHistory> {
    await delay();
    
    const article = getArticleById(articleId);
    if (!article) {
      throw {
        response: {
          data: {
            message: 'Article not found'
          }
        }
      };
    }
    
    // Remove existing history for this article
    readingHistory = readingHistory.filter(r => r.userId !== userId || r.articleId !== articleId);
    
    const history: ReadingHistory = {
      id: `history-${Date.now()}`,
      userId,
      articleId,
      article,
      viewedAt: new Date().toISOString(),
    };
    
    readingHistory.push(history);
    return history;
  },
};

// Export mock API as default
export const mockApi = {
  auth: authApi,
  articles: articlesApi,
  categories: categoriesApi,
  bookmarks: bookmarksApi,
  readingHistory: readingHistoryApi,
};
