import { Schema, model, Document, Types } from 'mongoose';

export type BookingStatus = 'pending' | 'accepted' | 'inProgress' | 'completed' | 'cancelled';

export interface IBooking extends Document {
  customer: Types.ObjectId;
  provider: Types.ObjectId;
  service: Types.ObjectId;
  status: BookingStatus;
  scheduledAt: Date;
  price: number;
  notes?: string;
  paymentStatus: 'pending' | 'paid' | 'failed';
  completedAt?: Date;
}

const bookingSchema = new Schema<IBooking>(
  {
    customer: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    provider: { type: Schema.Types.ObjectId, ref: 'ProviderProfile', required: true },
    service: { type: Schema.Types.ObjectId, ref: 'Service', required: true },
    status: {
      type: String,
      enum: ['pending', 'accepted', 'inProgress', 'completed', 'cancelled'],
      default: 'pending',
    },
    scheduledAt: { type: Date, required: true },
    price: { type: Number, required: true },
    notes: { type: String },
    paymentStatus: { type: String, enum: ['pending', 'paid', 'failed'], default: 'pending' },
    completedAt: { type: Date },
  },
  { timestamps: true }
);

export const BookingModel = model<IBooking>('Booking', bookingSchema);
