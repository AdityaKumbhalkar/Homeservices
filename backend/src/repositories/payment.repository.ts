import { PaymentModel, IPayment } from '../models/payment.model';
import { Types } from 'mongoose';

export const PaymentRepository = {
  create: (payload: Partial<IPayment>) => PaymentModel.create(payload),
  findByOrderId: (orderId: string) => PaymentModel.findOne({ razorpayOrderId: orderId }),
  findByBooking: (bookingId: string | Types.ObjectId) => PaymentModel.findOne({ booking: bookingId }),
  updateById: (id: string, update: Partial<IPayment>) => PaymentModel.findByIdAndUpdate(id, update, { new: true }),
};
