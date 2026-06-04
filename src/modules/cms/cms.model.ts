import mongoose, { Document, Model, Schema } from 'mongoose';

export interface IHomepageBanner {
  desktopImage: string;
  mobileImage: string;
  headline?: string;
  subheadline?: string;
  buttonText?: string;
  buttonUrl?: string;
  isActive: boolean;
}

export interface IHomepageSection extends Document {
  sectionType: 'HERO' | 'TRENDING' | 'BEST_SELLERS' | 'COLLECTIONS' | 'REVIEWS';
  title?: string;
  subtitle?: string;
  isActive: boolean;
  displayOrder: number;
  banners: IHomepageBanner[];
  createdAt: Date;
  updatedAt: Date;
}

const HomepageBannerSchema = new Schema<IHomepageBanner>({
  desktopImage: { type: String, required: true },
  mobileImage: { type: String, required: true },
  headline: { type: String },
  subheadline: { type: String },
  buttonText: { type: String },
  buttonUrl: { type: String },
  isActive: { type: Boolean, default: true },
});

const HomepageSectionSchema = new Schema<IHomepageSection>({
  sectionType: { type: String, enum: ['HERO', 'TRENDING', 'BEST_SELLERS', 'COLLECTIONS', 'REVIEWS'], required: true },
  title: { type: String },
  subtitle: { type: String },
  isActive: { type: Boolean, default: true },
  displayOrder: { type: Number, default: 0 },
  banners: [HomepageBannerSchema],
}, {
  timestamps: true,
});

export const HomepageSection: Model<IHomepageSection> = mongoose.model<IHomepageSection>('HomepageSection', HomepageSectionSchema);
