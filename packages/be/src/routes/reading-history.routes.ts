import { Router } from 'express';
import * as readingHistoryController from '../controllers/reading-history.controller';
import { authenticate } from '../middleware/auth';
import { validate } from '../middleware/validation';
import { createReadingHistorySchema } from '../validators';

const router = Router();

// All routes require authentication
router.use(authenticate);

router.get('/', readingHistoryController.getReadingHistory);
router.post('/', validate(createReadingHistorySchema), readingHistoryController.createReadingHistory);

export default router;
