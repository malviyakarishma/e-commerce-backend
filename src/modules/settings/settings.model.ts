import mongoose, { Document, Model, Schema } from 'mongoose';

export interface ISettings extends Document {
  settingKey: string;
  settingValue: any;
  updatedAt: Date;
}

const SettingsSchema = new Schema<ISettings>({
  settingKey: { type: String, required: true, unique: true, index: true },
  settingValue: { type: Schema.Types.Mixed, required: true },
}, {
  timestamps: { createdAt: false, updatedAt: true },
});

export const Settings: Model<ISettings> = mongoose.model<ISettings>('Settings', SettingsSchema);
