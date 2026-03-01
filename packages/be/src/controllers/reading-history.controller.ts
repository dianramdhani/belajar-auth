import { Response, NextFunction } from 'express';
import type { AuthRequest } from '../middleware/auth';
import * as readingHistoryService from '../services/reading-history.service';
import { createReadingHistorySchema } from '../validators';

export async function getReadingHistory(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    const userId = req.user!.userId;
    const { limit } = req.query;
    const history = await readingHistoryService.getReadingHistory(
      userId,
      limit ? parseInt(limit as string) : 50
    );
    res.status(200).json(history);
  } catch (error) {
    next(error);
  }
}

export async function createReadingHistory(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    const data = createReadingHistorySchema.parse(req.body);
    const userId = req.user!.userId;
    const history = await readingHistoryService.createReadingHistory(userId, data.articleId);
    res.status(201).json(history);
  } catch (error) {
    next(error);
  }
}
