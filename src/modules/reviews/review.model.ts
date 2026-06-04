import mongoose, { Document, Model, Schema } from 'mongoose';

export interface IReview extends Document {
  productId: mongoose.Types.ObjectId;
  userId: mongoose.Types.ObjectId;
  orderId?: mongoose.Types.ObjectId;
  rating: number;
  title?: string;
  reviewText?: string;
  status: 'PENDING' | 'PUBLISHED' | 'REJECTED' | 'HIDDEN';
  helpfulCount: number;
  imageUrls: string[];
  createdAt: Date;
  updatedAt: Date;
}

const ReviewSchema = new Schema<IReview>({
  productId: { type: Schema.Types.ObjectId, ref: 'Product', required: true, index: true },
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  orderId: { type: Schema.Types.ObjectId, ref: 'Order' },
  rating: { type: Number, required: true, min: 1, max: 5 },
  title: { type: String },
  reviewText: { type: String },
  status: { type: String, enum: ['PENDING', 'PUBLISHED', 'REJECTED', 'HIDDEN'], default: 'PENDING', index: true },
  helpfulCount: { type: Number, default: 0 },
  imageUrls: [{ type: String }],
}, {
  timestamps: true,
});

export const Review: Model<IReview> = mongoose.model<IReview>('Review', ReviewSchema);
