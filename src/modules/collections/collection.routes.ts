import { Router } from 'express';
import { CollectionController } from './collection.controller';

const router = Router();

router.get('/', CollectionController.getAll);
router.get('/:id', CollectionController.getById);

export default router;
