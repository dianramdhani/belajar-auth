import { Response, NextFunction } from 'express';
import type { AuthRequest } from '../middleware/auth';
import * as articleService from '../services/article.service';
import { createArticleSchema, updateArticleSchema } from '../validators';

export async function getArticles(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    const { status, categoryId, limit, offset } = req.query;

    const result = await articleService.getArticles({
      status: status as string,
      categoryId: categoryId as string,
      limit: limit ? parseInt(limit as string) : 10,
      offset: offset ? parseInt(offset as string) : 0,
    });

    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
}

export async function getArticleById(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    const { id } = req.params;
    const article = await articleService.getArticleById(id);

    if (!article) {
      return res.status(404).json({ message: 'Article not found' });
    }

    // Increment view count
    await articleService.incrementViewCount(id);

    res.status(200).json(article);
  } catch (error) {
    next(error);
  }
}

export async function createArticle(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    const data = createArticleSchema.parse(req.body);
    const authorId = req.user!.userId;

    const article = await articleService.createArticle(data, authorId);
    res.status(201).json(article);
  } catch (error) {
    next(error);
  }
}

export async function updateArticle(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    const { id } = req.params;
    const data = updateArticleSchema.parse(req.body);
    const userId = req.user!.userId;
    const userRole = req.user!.role;

    const article = await articleService.getArticleById(id);

    if (!article) {
      return res.status(404).json({ message: 'Article not found' });
    }

    // Check permission: author or editor
    if (article.authorId !== userId && userRole !== 'EDITOR') {
      return res.status(403).json({ message: 'Forbidden: Not your article' });
    }

    const updated = await articleService.updateArticle(id, data);
    res.status(200).json(updated);
  } catch (error) {
    next(error);
  }
}

export async function deleteArticle(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    const { id } = req.params;
    const userId = req.user!.userId;
    const userRole = req.user!.role;

    const article = await articleService.getArticleById(id);

    if (!article) {
      return res.status(404).json({ message: 'Article not found' });
    }

    // Check permission: author or editor
    if (article.authorId !== userId && userRole !== 'EDITOR') {
      return res.status(403).json({ message: 'Forbidden: Not your article' });
    }

    await articleService.deleteArticle(id);
    res.status(204).send();
  } catch (error) {
    next(error);
  }
}

export async function getMyArticles(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    const authorId = req.user!.userId;
    const { status, limit, offset } = req.query;

    const result = await articleService.getArticles({
      authorId,
      status: status as string,
      limit: limit ? parseInt(limit as string) : 10,
      offset: offset ? parseInt(offset as string) : 0,
    });

    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
}

export async function getPendingArticles(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    const articles = await articleService.getPendingArticles();
    res.status(200).json(articles);
  } catch (error) {
    next(error);
  }
}

export async function approveArticle(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    const { id } = req.params;
    const updated = await articleService.updateArticle(id, { status: 'PUBLISHED' });
    res.status(200).json(updated);
  } catch (error) {
    next(error);
  }
}

export async function rejectArticle(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    const { id } = req.params;
    const { rejectionReason } = req.body;

    const updated = await articleService.updateArticle(id, {
      status: 'REJECTED',
      rejectionReason,
    });

    res.status(200).json(updated);
  } catch (error) {
    next(error);
  }
}
