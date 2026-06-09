import { ReviewModel, IReview } from '../models/review.model';
import { Types } from 'mongoose';

export const ReviewRepository = {
  create: (payload: Partial<IReview>) => ReviewModel.create(payload),
  listByProvider: (providerId: string | Types.ObjectId) => ReviewModel.find({ provider: providerId }).populate('customer booking'),
  listByCustomer: (customerId: string | Types.ObjectId) => ReviewModel.find({ customer: customerId }).populate('provider booking'),
};
