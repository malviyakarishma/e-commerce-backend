import mongoose, { Document, Model, Schema } from 'mongoose';

export interface IProductView extends Document {
  productId: mongoose.Types.ObjectId;
  userId?: mongoose.Types.ObjectId;
  sessionId?: string;
  viewedAt: Date;
}

const ProductViewSchema = new Schema<IProductView>({
  productId: { type: Schema.Types.ObjectId, ref: 'Product', required: true, index: true },
  userId: { type: Schema.Types.ObjectId, ref: 'User' },
  sessionId: { type: String },
  viewedAt: { type: Date, default: Date.now },
});

export const ProductView: Model<IProductView> = mongoose.model<IProductView>('ProductView', ProductViewSchema);

export interface ISearchLog extends Document {
  userId?: mongoose.Types.ObjectId;
  searchQuery: string;
  resultCount: number;
  createdAt: Date;
}

const SearchLogSchema = new Schema<ISearchLog>({
  userId: { type: Schema.Types.ObjectId, ref: 'User' },
  searchQuery: { type: String, required: true, index: true },
  resultCount: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now },
});

export const SearchLog: Model<ISearchLog> = mongoose.model<ISearchLog>('SearchLog', SearchLogSchema);
