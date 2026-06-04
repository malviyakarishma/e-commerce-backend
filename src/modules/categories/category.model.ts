import mongoose, { Document, Model, Schema } from 'mongoose';

export interface ICategory extends Document {
  parentId?: mongoose.Types.ObjectId;
  name: string;
  slug: string;
  description?: string;
  imageUrl?: string;
  bannerUrl?: string;
  displayOrder: number;
  isActive: boolean;
  metaTitle?: string;
  metaDescription?: string;
  createdAt: Date;
  updatedAt: Date;
}

const CategorySchema = new Schema<ICategory>({
  parentId: { type: Schema.Types.ObjectId, ref: 'Category', default: null },
  name: { type: String, required: true },
  slug: { type: String, required: true, unique: true, index: true },
  description: { type: String },
  imageUrl: { type: String },
  bannerUrl: { type: String },
  displayOrder: { type: Number, default: 0 },
  isActive: { type: Boolean, default: true },
  metaTitle: { type: String },
  metaDescription: { type: String },
}, {
  timestamps: true,
});

export const Category: Model<ICategory> = mongoose.model<ICategory>('Category', CategorySchema);
