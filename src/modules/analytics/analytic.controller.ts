import { Request, Response, NextFunction } from 'express';
import { AnalyticService } from './analytic.service';

export class AnalyticController {
  static async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const data = await AnalyticService.getAll();
      res.status(200).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  }

  static async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const data = await AnalyticService.getById(req.params.id as string);
      res.status(200).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  }
}
