import { Schema, model, Document, Types } from 'mongoose';

export interface IProviderProfile extends Document {
  user: Types.ObjectId;
  companyName: string;
  description: string;
  categories: string[];
  hourlyRate: number;
  images: string[];
  location: string;
  availability: boolean;
  approved: boolean;
  earnings: number;
}

const providerProfileSchema = new Schema<IProviderProfile>(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    companyName: { type: String, required: true },
    description: { type: String, required: true },
    categories: [{ type: String, required: true }],
    hourlyRate: { type: Number, required: true },
    images: [{ type: String }],
    location: { type: String, required: true },
    availability: { type: Boolean, default: true },
    approved: { type: Boolean, default: false },
    earnings: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const ProviderProfileModel = model<IProviderProfile>('ProviderProfile', providerProfileSchema);
