import { Router } from 'express';
import { CartController } from './cart.controller';
import { protect } from '../../middlewares/auth.middleware';

const router = Router();

// Protect all cart routes
router.use(protect);

router.get('/', CartController.getCart);
router.post('/sync', CartController.syncCart);
router.post('/items', CartController.addItem);
router.put('/items/:itemId', CartController.updateItemQuantity);
router.delete('/items/:itemId', CartController.removeItem);
router.delete('/', CartController.clearCart);

export default router;
