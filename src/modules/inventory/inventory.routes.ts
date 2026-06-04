import { Router } from 'express';
import { InventoryController } from './inventory.controller';

const router = Router();

router.get('/', InventoryController.getAll);
router.get('/:id', InventoryController.getById);

export default router;
