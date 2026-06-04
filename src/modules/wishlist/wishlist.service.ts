import { Wishlist } from './wishlist.model';
import { Product } from '../products/product.model';

export class WishlistService {
  static async getMyWishlist(userId: string) {
    // Return the items directly since they contain all product snapshot data
    const wishlist = await Wishlist.find({ userId });
    return wishlist;
  }

  static async toggleWishlist(userId: string, productData: any) {
    const { id: productId, name, price, image, href } = productData;
    // Check if it exists
    const existing = await Wishlist.findOne({ userId, productId });
    
    if (existing) {
      // Remove from wishlist
      await Wishlist.deleteOne({ _id: existing._id });
      return { added: false, message: 'Removed from wishlist' };
    } else {
      // Add to wishlist
      await Wishlist.create({ userId, productId, name, price, image, href });
      return { added: true, message: 'Added to wishlist' };
    }
  }
}
