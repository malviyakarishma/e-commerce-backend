import { Product, IProduct } from './product.model';
import { NotFoundError } from '../../utils/errors';

export class ProductService {
  static async getAll(query: any = {}) {
    const {
      category,
      collection,
      status = 'ACTIVE',
      isFeatured,
      isBestSeller,
      isNewArrival,
      isSale,
      sort = '-createdAt',
      page = 1,
      limit = 20,
      search,
    } = query;

    const filter: any = { status, deletedAt: null };

    if (category) filter.categoryId = category;
    if (collection) filter.collections = collection;
    if (isFeatured !== undefined) filter.isFeatured = isFeatured === 'true';
    if (isBestSeller !== undefined) filter.isBestSeller = isBestSeller === 'true';
    if (isNewArrival !== undefined) filter.isNewArrival = isNewArrival === 'true';
    if (isSale !== undefined) filter.isSale = isSale === 'true';
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { brand: { $regex: search, $options: 'i' } },
      ];
    }

    const skip = (Number(page) - 1) * Number(limit);

    const [products, total] = await Promise.all([
      Product.find(filter)
        .populate('categoryId', 'name slug')
        .sort(sort)
        .skip(skip)
        .limit(Number(limit))
        .lean(),
      Product.countDocuments(filter),
    ]);

    return {
      products,
      pagination: {
        total,
        page: Number(page),
        limit: Number(limit),
        pages: Math.ceil(total / Number(limit)),
      },
    };
  }

  static async getById(id: string) {
    const product = await Product.findById(id)
      .populate('categoryId', 'name slug')
      .lean();
    if (!product) throw new NotFoundError('Product not found');
    return product;
  }

  static async getBySlug(slug: string) {
    const product = await Product.findOne({ slug, status: 'ACTIVE', deletedAt: null })
      .populate('categoryId', 'name slug')
      .lean();
    if (!product) throw new NotFoundError('Product not found');
    return product;
  }

  static async create(data: Partial<IProduct>) {
    const product = new Product(data);
    return product.save();
  }

  static async update(id: string, data: Partial<IProduct>) {
    const product = await Product.findByIdAndUpdate(id, data, { new: true, runValidators: true });
    if (!product) throw new NotFoundError('Product not found');
    return product;
  }

  static async delete(id: string) {
    const product = await Product.findByIdAndUpdate(id, { deletedAt: new Date() }, { new: true });
    if (!product) throw new NotFoundError('Product not found');
    return product;
  }
}
