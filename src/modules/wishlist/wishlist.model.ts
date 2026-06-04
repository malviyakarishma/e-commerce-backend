import mongoose, { Document, Model, Schema } from 'mongoose';

export interface IWishlist extends Document {
  userId: mongoose.Types.ObjectId;
  productId: string;
  name: string;
  price: number;
  image: string;
  href: string;
  createdAt: Date;
}

const WishlistSchema = new Schema<IWishlist>({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  productId: { type: String, required: true, index: true },
  name: { type: String, required: true },
  price: { type: Number, required: true },
  image: { type: String, required: true },
  href: { type: String, required: true },
}, {
  timestamps: { createdAt: true, updatedAt: false },
});

// Compound index to ensure a user can't wishlist the same product twice
WishlistSchema.index({ userId: 1, productId: 1 }, { unique: true });

export const Wishlist: Model<IWishlist> = mongoose.model<IWishlist>('Wishlist', WishlistSchema);
