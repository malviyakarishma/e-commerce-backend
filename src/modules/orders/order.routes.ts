import { Router } from 'express';
import { OrderController } from './order.controller';
import { protect } from '../../middlewares/auth.middleware';

const router = Router();

router.post('/checkout', protect, OrderController.createCheckoutSession);
router.get('/', protect, OrderController.getAll);
router.get('/:id', protect, OrderController.getById);

export default router;
