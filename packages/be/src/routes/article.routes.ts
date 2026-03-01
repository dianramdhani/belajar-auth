import { Router } from 'express';
import * as articleController from '../controllers/article.controller';
import { authenticate, authorize } from '../middleware/auth';
import { validate } from '../middleware/validation';
import { createArticleSchema, updateArticleSchema } from '../validators';

const router = Router();

// Public routes
router.get('/', articleController.getArticles);
router.get('/:id', articleController.getArticleById);

// Protected routes
router.post(
  '/',
  authenticate,
  authorize('JOURNALIST', 'EDITOR'),
  validate(createArticleSchema),
  articleController.createArticle
);

router.patch(
  '/:id',
  authenticate,
  authorize('JOURNALIST', 'EDITOR'),
  validate(updateArticleSchema),
  articleController.updateArticle
);

router.delete('/:id', authenticate, authorize('JOURNALIST', 'EDITOR'), articleController.deleteArticle);

// My articles
router.get('/my/list', authenticate, authorize('JOURNALIST', 'EDITOR'), articleController.getMyArticles);

// Editor routes
router.get('/pending/list', authenticate, authorize('EDITOR'), articleController.getPendingArticles);
router.patch('/:id/approve', authenticate, authorize('EDITOR'), articleController.approveArticle);
router.patch('/:id/reject', authenticate, authorize('EDITOR'), articleController.rejectArticle);

export default router;
