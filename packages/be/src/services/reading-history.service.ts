import prisma from '../config/database';

export async function getReadingHistory(userId: string, limit = 50) {
  return prisma.readingHistory.findMany({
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
    orderBy: { viewedAt: 'desc' },
    take: limit,
  });
}

export async function createReadingHistory(userId: string, articleId: string) {
  // Delete existing history for this article to avoid duplicates
  await prisma.readingHistory.deleteMany({
    where: {
      userId,
      articleId,
    },
  });

  return prisma.readingHistory.create({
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
