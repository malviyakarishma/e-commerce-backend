import { Request, Response, NextFunction } from 'express';
import { WishlistService } from './wishlist.service';

export class WishlistController {
  static async getMyWishlist(req: Request, res: Response, next: NextFunction) {
    try {
      const userId = (req as any).user._id; // Set by protect middleware
      const data = await WishlistService.getMyWishlist(userId);
      res.status(200).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  }

  static async toggleWishlist(req: Request, res: Response, next: NextFunction) {
    try {
      const userId = (req as any).user._id; // Set by protect middleware
      const productData = req.body;
      
      if (!productData || !productData.id) {
        return res.status(400).json({ success: false, message: 'productData with id is required' });
      }

      const data = await WishlistService.toggleWishlist(userId, productData);
      res.status(200).json({ success: true, ...data });
    } catch (error) {
      next(error);
    }
  }
}
