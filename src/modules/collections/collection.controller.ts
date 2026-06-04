import { Request, Response, NextFunction } from 'express';
import { CollectionService } from './collection.service';

export class CollectionController {
  static async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const data = await CollectionService.getAll();
      res.status(200).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  }

  static async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const data = await CollectionService.getById(req.params.id as string);
      res.status(200).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  }
}
