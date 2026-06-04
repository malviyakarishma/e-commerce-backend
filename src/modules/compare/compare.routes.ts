import { Router } from 'express';
import { CompareController } from './compare.controller';

const router = Router();

router.get('/', CompareController.getAll);
router.get('/:id', CompareController.getById);

export default router;
