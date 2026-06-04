import { Response, NextFunction } from 'express';
import { CartService } from './cart.service';
import { AuthRequest } from '../../middlewares/auth.middleware';

export class CartController {
  static async getCart(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const cart = await CartService.getCart(req.user.id);
      res.status(200).json({ success: true, data: cart });
    } catch (error) {
      next(error);
    }
  }

  static async syncCart(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { items } = req.body;
      const cart = await CartService.syncCart(req.user.id, items);
      res.status(200).json({ success: true, data: cart });
    } catch (error) {
      next(error);
    }
  }

  static async addItem(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const item = req.body;
      const cart = await CartService.addItem(req.user.id, item);
      res.status(200).json({ success: true, data: cart });
    } catch (error) {
      next(error);
    }
  }

  static async updateItemQuantity(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { quantity } = req.body;
      const { itemId } = req.params;
      const cart = await CartService.updateItemQuantity(req.user.id, String(itemId), quantity);
      res.status(200).json({ success: true, data: cart });
    } catch (error) {
      next(error);
    }
  }

  static async removeItem(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { itemId } = req.params;
      const cart = await CartService.removeItem(req.user.id, String(itemId));
      res.status(200).json({ success: true, data: cart });
    } catch (error) {
      next(error);
    }
  }

  static async clearCart(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const cart = await CartService.clearCart(req.user.id);
      res.status(200).json({ success: true, data: cart });
    } catch (error) {
      next(error);
    }
  }
}
