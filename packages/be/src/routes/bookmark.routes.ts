import { Router } from 'express';
import * as bookmarkController from '../controllers/bookmark.controller';
import { authenticate } from '../middleware/auth';
import { validate } from '../middleware/validation';
import { createBookmarkSchema } from '../validators';

const router = Router();

// All routes require authentication
router.use(authenticate);

router.get('/', bookmarkController.getBookmarks);
router.post('/', validate(createBookmarkSchema), bookmarkController.createBookmark);
router.delete('/:articleId', bookmarkController.deleteBookmark);

export default router;
