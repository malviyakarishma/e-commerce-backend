import { Router } from 'express';
import { WishlistController } from './wishlist.controller';
import { protect } from '../../middlewares/auth.middleware';

const router = Router();

// Protect all wishlist routes
router.use(protect);

router.get('/', WishlistController.getMyWishlist);
router.post('/', WishlistController.toggleWishlist);

export default router;
