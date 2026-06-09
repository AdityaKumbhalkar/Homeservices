import { Schema, model, Document, Types } from 'mongoose';

export interface IService extends Document {
  title: string;
  description: string;
  category: string;
  price: number;
  durationMinutes: number;
  provider: Types.ObjectId;
  images: string[];
  rating: number;
  tags: string[];
  active: boolean;
}

const serviceSchema = new Schema<IService>(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true },
    price: { type: Number, required: true },
    durationMinutes: { type: Number, required: true, default: 60 },
    provider: { type: Schema.Types.ObjectId, ref: 'ProviderProfile', required: true },
    images: [{ type: String }],
    rating: { type: Number, default: 0 },
    tags: [{ type: String }],
    active: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const ServiceModel = model<IService>('Service', serviceSchema);
