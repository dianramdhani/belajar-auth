import prisma from '../config/database';
import type { CreateArticleInput, UpdateArticleInput } from '../validators';

interface GetArticlesFilters {
  status?: string;
  categoryId?: string;
  authorId?: string;
  limit?: number;
  offset?: number;
}

export async function getArticles(filters: GetArticlesFilters = {}) {
  const { status, categoryId, authorId, limit = 10, offset = 0 } = filters;

  const where: any = {};

  if (status) where.status = status;
  if (categoryId) where.categoryId = categoryId;
  if (authorId) where.authorId = authorId;

  const [articles, total] = await Promise.all([
    prisma.article.findMany({
      where,
      include: {
        category: true,
        author: {
          select: {
            id: true,
            name: true,
            email: true,
            role: true,
          },
        },
      },
      orderBy: { publishedAt: 'desc' },
      take: limit,
      skip: offset,
    }),
    prisma.article.count({ where }),
  ]);

  return { articles, total };
}

export async function getArticleById(id: string) {
  return prisma.article.findUnique({
    where: { id },
    include: {
      category: true,
      author: {
        select: {
          id: true,
          name: true,
          email: true,
          role: true,
        },
      },
    },
  });
}

export async function createArticle(data: CreateArticleInput, authorId: string) {
  return prisma.article.create({
    data: {
      ...data,
      authorId,
      excerpt: data.content.slice(0, 200) + '...',
    },
    include: {
      category: true,
      author: {
        select: {
          id: true,
          name: true,
          email: true,
          role: true,
        },
      },
    },
  });
}

export async function updateArticle(id: string, data: UpdateArticleInput) {
  const updateData: any = { ...data };

  // Auto-generate excerpt if content changed
  if (data.content) {
    updateData.excerpt = data.content.slice(0, 200) + '...';
  }

  // Set publishedAt when status changes to PUBLISHED
  if (data.status === 'PUBLISHED') {
    updateData.publishedAt = new Date();
  }

  return prisma.article.update({
    where: { id },
    data: updateData,
    include: {
      category: true,
      author: {
        select: {
          id: true,
          name: true,
          email: true,
          role: true,
        },
      },
    },
  });
}

export async function deleteArticle(id: string) {
  return prisma.article.delete({
    where: { id },
  });
}

export async function incrementViewCount(id: string) {
  return prisma.article.update({
    where: { id },
    data: { viewCount: { increment: 1 } },
  });
}

export async function getPendingArticles() {
  return prisma.article.findMany({
    where: { status: 'PENDING' },
    include: {
      category: true,
      author: {
        select: {
          id: true,
          name: true,
          email: true,
          role: true,
        },
      },
    },
    orderBy: { createdAt: 'desc' },
  });
}
