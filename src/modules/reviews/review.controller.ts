import { Request, Response, NextFunction } from 'express';
import { ReviewService } from './review.service';

export class ReviewController {
  static async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const data = await ReviewService.getAll();
      res.status(200).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  }

  static async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const data = await ReviewService.getById(req.params.id as string);
      res.status(200).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  }
}
