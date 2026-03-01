import useSWR from 'swr';
import api from '@/lib/axios';
import type { Article, Category, Bookmark, ReadingHistory } from '@/types';

const fetcher = async (url: string) => {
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
    fetcher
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
    if (isBookmarked) {
      await api.delete(`/bookmarks/${articleId}`);
    } else {
      await api.post('/bookmarks', { articleId });
    }
  };
  
  return toggleBookmark;
}
