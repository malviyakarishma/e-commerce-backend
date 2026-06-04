import { Cart, ICartItem } from './cart.model';

export class CartService {
  static async getCart(userId: string) {
    let cart = await Cart.findOne({ userId });
    if (!cart) {
      cart = await Cart.create({ userId, items: [] });
    }
    return cart;
  }

  static async syncCart(userId: string, items: ICartItem[]) {
    // Overwrites entire cart items (useful for initial sync or full updates)
    const cart = await Cart.findOneAndUpdate(
      { userId },
      { $set: { items } },
      { new: true, upsert: true }
    );
    return cart;
  }

  static async addItem(userId: string, item: ICartItem) {
    let cart = await Cart.findOne({ userId });
    if (!cart) {
      cart = new Cart({ userId, items: [] });
    }

    // Check if same item with same variants exists
    const existingIndex = cart.items.findIndex(
      (i) => i.productId === item.productId && i.size === item.size && i.color === item.color
    );

    if (existingIndex >= 0) {
      cart.items[existingIndex].quantity += item.quantity;
    } else {
      cart.items.push(item);
    }

    await cart.save();
    return cart;
  }

  static async updateItemQuantity(userId: string, itemId: string, quantity: number) {
    const cart = await Cart.findOne({ userId });
    if (!cart) return null;

    const item = cart.items.find((i) => i.id === itemId);
    if (item) {
      item.quantity = Math.max(1, quantity);
      await cart.save();
    }
    return cart;
  }

  static async removeItem(userId: string, itemId: string) {
    const cart = await Cart.findOne({ userId });
    if (!cart) return null;

    cart.items = cart.items.filter((i) => i.id !== itemId);
    await cart.save();
    return cart;
  }

  static async clearCart(userId: string) {
    const cart = await Cart.findOne({ userId });
    if (cart) {
      cart.items = [];
      await cart.save();
    }
    return cart;
  }
}
