import { BookingModel, IBooking } from '../models/booking.model';
import { Types } from 'mongoose';

export const BookingRepository = {
  create: (payload: Partial<IBooking>) => BookingModel.create(payload),
  findById: (id: string | Types.ObjectId) => BookingModel.findById(id),
  listByCustomer: (customerId: string | Types.ObjectId) => BookingModel.find({ customer: customerId }).populate('service provider'),
  listByProvider: (providerId: string | Types.ObjectId) => BookingModel.find({ provider: providerId }).populate('service customer'),
  updateById: (id: string, update: Partial<IBooking>) => BookingModel.findByIdAndUpdate(id, update, { new: true }),
  list: (filter = {}) => BookingModel.find(filter).populate('service customer provider'),
};
