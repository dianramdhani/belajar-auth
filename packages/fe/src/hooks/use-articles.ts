import useSWR from 'swr';
import api from '@/lib/axios';
import { mockApi } from '@/lib/mock-api';
import { authStore } from '@/store/auth-store';
import type { Article, Category, Bookmark, ReadingHistory } from '@/types';

// Check if we should use mock API
const useMock = !import.meta.env.VITE_USE_REAL_API || import.meta.env.VITE_USE_REAL_API === 'false';

const fetcher = async (url: string) => {
  if (useMock) {
    // Route to mock API based on URL
    if (url.startsWith('/articles')) {
      if (url === '/articles/my') {
        const user = authStore.getState().user;
        if (!user) return [];
        return mockApi.articles.getMyArticles(user.id);
      }
      if (url === '/articles/pending') {
        return mockApi.articles.getPendingArticles();
      }
      const params = new URLSearchParams(url.split('?')[1] || '');
      const category = params.get('category') || undefined;
      const limit = params.get('limit') ? parseInt(params.get('limit')!) : undefined;
      return mockApi.articles.getAll({ category, limit });
    }
    if (url.startsWith('/categories')) {
      return mockApi.categories.getAll();
    }
    if (url.startsWith('/bookmarks')) {
      const user = authStore.getState().user;
      if (!user) return [];
      return mockApi.bookmarks.getAll(user.id);
    }
    if (url.startsWith('/reading-history')) {
      const user = authStore.getState().user;
      if (!user) return [];
      return mockApi.readingHistory.getAll(user.id);
    }
    return [];
  }
  
  const response = await api.get(url);
  return response.data;
};

const mockArticleFetcher = async (url: string) => {
  if (useMock) {
    const id = url.split('/').pop()!;
    return mockApi.articles.getById(id);
  }
  const response = await api.get(url);
  return response.data;
};

export function useArticles(params?: { category?: string; limit?: number }) {
  const queryString = params 
    ? `?${new URLSearchParams(params as Record<string, string>).toString()}`
    : '';
  
  const { data, error, isLoading, mutate } = useSWR<Article[]>(
    `/articles${queryString}`,
    fetcher
  );
  
  return {
    articles: data,
    isLoading,
    isError: error,
    mutate,
  };
}

export function useArticle(id: string) {
  const { data, error, isLoading, mutate } = useSWR<Article>(
    id ? `/articles/${id}` : null,
    mockArticleFetcher
  );
  
  return {
    article: data,
    isLoading,
    isError: error,
    mutate,
  };
}

export function useCategories() {
  const { data, error, isLoading, mutate } = useSWR<Category[]>(
    '/categories',
    fetcher
  );
  
  return {
    categories: data,
    isLoading,
    isError: error,
    mutate,
  };
}

export function useBookmarks() {
  const { data, error, isLoading, mutate } = useSWR<Bookmark[]>(
    '/bookmarks',
    fetcher
  );
  
  return {
    bookmarks: data,
    isLoading,
    isError: error,
    mutate,
  };
}

export function useReadingHistory() {
  const { data, error, isLoading, mutate } = useSWR<ReadingHistory[]>(
    '/reading-history',
    fetcher
  );
  
  return {
    history: data,
    isLoading,
    isError: error,
    mutate,
  };
}

export function useMyArticles() {
  const { data, error, isLoading, mutate } = useSWR<Article[]>(
    '/articles/my',
    fetcher
  );
  
  return {
    articles: data,
    isLoading,
    isError: error,
    mutate,
  };
}

export function usePendingArticles() {
  const { data, error, isLoading, mutate } = useSWR<Article[]>(
    '/articles/pending',
    fetcher
  );
  
  return {
    articles: data,
    isLoading,
    isError: error,
    mutate,
  };
}

export function useBookmarkArticle() {
  const toggleBookmark = async (articleId: string, isBookmarked: boolean) => {
    const user = authStore.getState().user;
    if (!user) throw new Error('Not authenticated');
    
    if (useMock) {
      if (isBookmarked) {
        await mockApi.bookmarks.delete(user.id, articleId);
      } else {
        await mockApi.bookmarks.create(user.id, articleId);
      }
    } else {
      if (isBookmarked) {
        await api.delete(`/bookmarks/${articleId}`);
      } else {
        await api.post('/bookmarks', { articleId });
      }
    }
  };
  
  return toggleBookmark;
}

export function useRecordReadingHistory() {
  const record = async (articleId: string) => {
    const user = authStore.getState().user;
    if (!user) return;
    
    if (useMock) {
      await mockApi.readingHistory.create(user.id, articleId);
    } else {
      try {
        await api.post('/reading-history', { articleId });
      } catch {
        // Ignore errors
      }
    }
  };
  
  return record;
}
