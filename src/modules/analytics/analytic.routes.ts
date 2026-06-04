import { Router } from 'express';
import { AnalyticController } from './analytic.controller';

const router = Router();

router.get('/', AnalyticController.getAll);
router.get('/:id', AnalyticController.getById);

export default router;
