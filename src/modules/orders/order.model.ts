import mongoose, { Document, Model, Schema } from 'mongoose';

export interface IOrderItem {
  productId?: mongoose.Types.ObjectId;
  variantId?: string; // string or objectid depending on if variant is an embedded doc in Product with a custom _id
  productName: string;
  variantDetails: any; // snapshot of variant
  unitPrice: number;
  quantity: number;
  lineTotal: number;
}

export interface IOrderAddress {
  fullName: string;
  phone?: string;
  country: string;
  state: string;
  city: string;
  addressLine1: string;
  addressLine2?: string;
  postalCode: string;
}

export interface IPayment {
  stripePaymentIntent?: string;
  amount: number;
  currency: string;
  status: 'PENDING' | 'SUCCEEDED' | 'FAILED' | 'REFUNDED';
  paymentMethod?: string;
}

export interface IOrder extends Document {
  orderNumber: string;
  userId?: mongoose.Types.ObjectId;
  subtotal: number;
  discountAmount: number;
  taxAmount: number;
  totalAmount: number;
  currency: string;
  paymentStatus: 'PENDING' | 'PAID' | 'FAILED' | 'REFUNDED';
  orderStatus: 'PENDING' | 'UNFULFILLED' | 'PROCESSING' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED';
  notes?: string;
  items: IOrderItem[];
  shippingAddress: IOrderAddress;
  payment: IPayment;
  createdAt: Date;
  updatedAt: Date;
}

const OrderItemSchema = new Schema<IOrderItem>({
  productId: { type: Schema.Types.ObjectId, ref: 'Product' },
  variantId: { type: String },
  productName: { type: String, required: true },
  variantDetails: { type: Schema.Types.Mixed },
  unitPrice: { type: Number, required: true },
  quantity: { type: Number, required: true },
  lineTotal: { type: Number, required: true },
});

const OrderAddressSchema = new Schema<IOrderAddress>({
  fullName: { type: String, required: true },
  phone: { type: String },
  country: { type: String, required: true },
  state: { type: String, required: true },
  city: { type: String, required: true },
  addressLine1: { type: String, required: true },
  addressLine2: { type: String },
  postalCode: { type: String, required: true },
});

const PaymentSchema = new Schema<IPayment>({
  stripePaymentIntent: { type: String },
  amount: { type: Number, required: true },
  currency: { type: String, default: 'USD' },
  status: { type: String, enum: ['PENDING', 'SUCCEEDED', 'FAILED', 'REFUNDED'], default: 'PENDING' },
  paymentMethod: { type: String },
});

const OrderSchema = new Schema<IOrder>({
  orderNumber: { type: String, required: true, unique: true, index: true },
  userId: { type: Schema.Types.ObjectId, ref: 'User', index: true },
  subtotal: { type: Number, required: true },
  discountAmount: { type: Number, default: 0 },
  taxAmount: { type: Number, default: 0 },
  totalAmount: { type: Number, required: true },
  currency: { type: String, default: 'USD' },
  paymentStatus: { type: String, enum: ['PENDING', 'PAID', 'FAILED', 'REFUNDED'], default: 'PENDING', index: true },
  orderStatus: { type: String, enum: ['PENDING', 'UNFULFILLED', 'PROCESSING', 'SHIPPED', 'DELIVERED', 'CANCELLED'], default: 'UNFULFILLED', index: true },
  notes: { type: String },
  items: [OrderItemSchema],
  shippingAddress: { type: OrderAddressSchema, required: true },
  payment: { type: PaymentSchema, required: true },
}, {
  timestamps: true,
});

export const Order: Model<IOrder> = mongoose.model<IOrder>('Order', OrderSchema);
