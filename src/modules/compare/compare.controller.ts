import { Request, Response, NextFunction } from 'express';
import { CompareService } from './compare.service';

export class CompareController {
  static async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const data = await CompareService.getAll();
      res.status(200).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  }

  static async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const data = await CompareService.getById(req.params.id as string);
      res.status(200).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  }
}
