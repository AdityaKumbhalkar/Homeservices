import { ReviewRepository } from '../repositories/review.repository';
import { IReview } from '../models/review.model';

export const ReviewService = {
  createReview: async (payload: Partial<IReview>) => ReviewRepository.create(payload),
  listByProvider: async (providerId: string) => ReviewRepository.listByProvider(providerId),
  listByCustomer: async (customerId: string) => ReviewRepository.listByCustomer(customerId),
};
