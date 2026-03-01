import prisma from '../config/database';

export async function getBookmarks(userId: string) {
  return prisma.bookmark.findMany({
    where: { userId },
    include: {
      article: {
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
      },
    },
    orderBy: { createdAt: 'desc' },
  });
}

export async function createBookmark(userId: string, articleId: string) {
  return prisma.bookmark.create({
    data: {
      userId,
      articleId,
    },
    include: {
      article: {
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
      },
    },
  });
}

export async function deleteBookmark(userId: string, articleId: string) {
  return prisma.bookmark.deleteMany({
    where: {
      userId,
      articleId,
    },
  });
}
