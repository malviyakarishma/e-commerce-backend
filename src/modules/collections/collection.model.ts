import mongoose, { Document, Model, Schema } from 'mongoose';

export interface ICollection extends Document {
  name: string;
  slug: string;
  description?: string;
  bannerImage?: string;
  isActive: boolean;
  displayOrder: number;
  metaTitle?: string;
  metaDescription?: string;
  createdAt: Date;
  updatedAt: Date;
}

const CollectionSchema = new Schema<ICollection>({
  name: { type: String, required: true },
  slug: { type: String, required: true, unique: true, index: true },
  description: { type: String },
  bannerImage: { type: String },
  isActive: { type: Boolean, default: true },
  displayOrder: { type: Number, default: 0 },
  metaTitle: { type: String },
  metaDescription: { type: String },
}, {
  timestamps: true,
});

export const Collection: Model<ICollection> = mongoose.model<ICollection>('Collection', CollectionSchema);
