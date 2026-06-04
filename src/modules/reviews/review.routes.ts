import { Router } from 'express';
import { ReviewController } from './review.controller';

const router = Router();

router.get('/', ReviewController.getAll);
router.get('/:id', ReviewController.getById);

export default router;
