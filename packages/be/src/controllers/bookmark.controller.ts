import { Response, NextFunction } from 'express';
import type { AuthRequest } from '../middleware/auth';
import * as bookmarkService from '../services/bookmark.service';
import { createBookmarkSchema } from '../validators';

export async function getBookmarks(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    const userId = req.user!.userId;
    const bookmarks = await bookmarkService.getBookmarks(userId);
    res.status(200).json(bookmarks);
  } catch (error) {
    next(error);
  }
}

export async function createBookmark(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    const data = createBookmarkSchema.parse(req.body);
    const userId = req.user!.userId;
    const bookmark = await bookmarkService.createBookmark(userId, data.articleId);
    res.status(201).json(bookmark);
  } catch (error) {
    next(error);
  }
}

export async function deleteBookmark(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    const { articleId } = req.params;
    const userId = req.user!.userId;
    await bookmarkService.deleteBookmark(userId, articleId);
    res.status(204).send();
  } catch (error) {
    next(error);
  }
}
