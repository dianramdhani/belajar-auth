import { Router } from 'express';
import authRoutes from './auth.routes';
import articleRoutes from './article.routes';
import categoryRoutes from './category.routes';
import bookmarkRoutes from './bookmark.routes';
import readingHistoryRoutes from './reading-history.routes';

const router = Router();

router.use('/auth', authRoutes);
router.use('/articles', articleRoutes);
router.use('/categories', categoryRoutes);
router.use('/bookmarks', bookmarkRoutes);
router.use('/reading-history', readingHistoryRoutes);

export default router;
