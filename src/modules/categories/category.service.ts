import { Category, ICategory } from './category.model';
import { NotFoundError } from '../../utils/errors';

export class CategoryService {
  static async getAll() {
    return Category.find({ isActive: true }).sort('displayOrder').lean();
  }

  static async getById(id: string) {
    const category = await Category.findById(id).lean();
    if (!category) throw new NotFoundError('Category not found');
    return category;
  }

  static async getBySlug(slug: string) {
    const category = await Category.findOne({ slug, isActive: true }).lean();
    if (!category) throw new NotFoundError('Category not found');
    return category;
  }
}
