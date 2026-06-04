import mongoose, { Document, Model, Schema } from 'mongoose';

export interface IProductImage {
  imageUrl: string;
  altText?: string;
  displayOrder: number;
  isPrimary: boolean;
}

export interface IVariantAttribute {
  size?: string;
  color?: string;
  material?: string;
  fit?: string;
  pattern?: string;
}

export interface IProductVariant {
  sku: string;
  price: number;
  salePrice?: number;
  costPrice?: number;
  status: 'ACTIVE' | 'OUT_OF_STOCK' | 'DISCONTINUED';
  attributes: IVariantAttribute;
  imageUrls: string[];
  inventory: {
    quantity: number;
    reservedQuantity: number;
    lowStockThreshold: number;
  };
}

export interface IProduct extends Document {
  name: string;
  slug: string;
  shortDescription?: string;
  description?: string;
  categoryId?: mongoose.Types.ObjectId;
  collections: mongoose.Types.ObjectId[];
  brand?: string;
  status: 'ACTIVE' | 'DRAFT' | 'ARCHIVED';
  isFeatured: boolean;
  isBestSeller: boolean;
  isNewArrival: boolean;
  isSale: boolean;
  averageRating: number;
  reviewCount: number;
  seoTitle?: string;
  seoDescription?: string;
  images: IProductImage[];
  variants: IProductVariant[];
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date;
}

const ProductImageSchema = new Schema<IProductImage>({
  imageUrl: { type: String, required: true },
  altText: { type: String },
  displayOrder: { type: Number, default: 0 },
  isPrimary: { type: Boolean, default: false },
});

const VariantAttributeSchema = new Schema<IVariantAttribute>({
  size: { type: String },
  color: { type: String },
  material: { type: String },
  fit: { type: String },
  pattern: { type: String },
}, { _id: false });

const ProductVariantSchema = new Schema<IProductVariant>({
  sku: { type: String, required: true }, // Not uniquely indexed globally here because it's embedded, but can be checked in app logic
  price: { type: Number, required: true },
  salePrice: { type: Number },
  costPrice: { type: Number },
  status: { type: String, enum: ['ACTIVE', 'OUT_OF_STOCK', 'DISCONTINUED'], default: 'ACTIVE' },
  attributes: { type: VariantAttributeSchema, default: {} },
  imageUrls: [{ type: String }],
  inventory: {
    quantity: { type: Number, default: 0 },
    reservedQuantity: { type: Number, default: 0 },
    lowStockThreshold: { type: Number, default: 5 },
  }
});

const ProductSchema = new Schema<IProduct>({
  name: { type: String, required: true },
  slug: { type: String, required: true, unique: true, index: true },
  shortDescription: { type: String },
  description: { type: String },
  categoryId: { type: Schema.Types.ObjectId, ref: 'Category', index: true },
  collections: [{ type: Schema.Types.ObjectId, ref: 'Collection', index: true }],
  brand: { type: String, index: true },
  status: { type: String, enum: ['ACTIVE', 'DRAFT', 'ARCHIVED'], default: 'DRAFT', index: true },
  isFeatured: { type: Boolean, default: false },
  isBestSeller: { type: Boolean, default: false },
  isNewArrival: { type: Boolean, default: false },
  isSale: { type: Boolean, default: false },
  averageRating: { type: Number, default: 0 },
  reviewCount: { type: Number, default: 0 },
  seoTitle: { type: String },
  seoDescription: { type: String },
  images: [ProductImageSchema],
  variants: [ProductVariantSchema],
  deletedAt: { type: Date },
}, {
  timestamps: true,
});

export const Product: Model<IProduct> = mongoose.model<IProduct>('Product', ProductSchema);
