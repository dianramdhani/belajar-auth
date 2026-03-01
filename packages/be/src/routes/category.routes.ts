import { Router } from 'express';
import * as categoryController from '../controllers/category.controller';
import { authenticate, authorize } from '../middleware/auth';
import { validate } from '../middleware/validation';
import { createCategorySchema, updateCategorySchema } from '../validators';

const router = Router();

// Public route
router.get('/', categoryController.getCategories);

// Protected routes (Editor only)
router.post(
  '/',
  authenticate,
  authorize('EDITOR'),
  validate(createCategorySchema),
  categoryController.createCategory
);

router.patch(
  '/:id',
  authenticate,
  authorize('EDITOR'),
  validate(updateCategorySchema),
  categoryController.updateCategory
);

router.delete('/:id', authenticate, authorize('EDITOR'), categoryController.deleteCategory);

export default router;
