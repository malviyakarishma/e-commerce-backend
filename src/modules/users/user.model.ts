import mongoose, { Document, Model, Schema } from 'mongoose';

export interface IAddress {
  fullName: string;
  phone?: string;
  country: string;
  state: string;
  city: string;
  addressLine1: string;
  addressLine2?: string;
  postalCode: string;
  isDefault: boolean;
}

export interface IUser extends Document {
  id: string;
  email: string;
  passwordHash?: string;
  firstName?: string;
  lastName?: string;
  phone?: string;
  avatarUrl?: string;
  currencyPreference: string;
  role: 'USER' | 'ADMIN';
  isActive: boolean;
  isVerified: boolean;
  lastLogin?: Date;
  addresses: IAddress[];
  createdAt: Date;
  updatedAt: Date;
}

const AddressSchema = new Schema<IAddress>({
  fullName: { type: String, required: true },
  phone: { type: String },
  country: { type: String, required: true },
  state: { type: String, required: true },
  city: { type: String, required: true },
  addressLine1: { type: String, required: true },
  addressLine2: { type: String },
  postalCode: { type: String, required: true },
  isDefault: { type: Boolean, default: false },
});

const UserSchema = new Schema<IUser>({
  email: { type: String, required: true, unique: true, index: true },
  passwordHash: { type: String },
  firstName: { type: String },
  lastName: { type: String },
  phone: { type: String },
  avatarUrl: { type: String },
  currencyPreference: { type: String, default: 'USD' },
  role: { type: String, enum: ['USER', 'ADMIN'], default: 'USER' },
  isActive: { type: Boolean, default: true, index: true },
  isVerified: { type: Boolean, default: false },
  lastLogin: { type: Date },
  addresses: [AddressSchema],
}, {
  timestamps: true,
});

export const User: Model<IUser> = mongoose.model<IUser>('User', UserSchema);
