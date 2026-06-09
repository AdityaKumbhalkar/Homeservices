import { Request, Response, NextFunction } from 'express';
import { ReviewService } from '../services/review.service';
import { successResponse } from '../utils/apiResponse';
import { AuthRequest } from '../middleware/auth.middleware';

export const createReview = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const payload = { ...req.body, customer: req.user!._id };
    const review = await ReviewService.createReview(payload);
    return successResponse(res, review, 'Review submitted', 201);
  } catch (error) {
    next(error);
  }
};

export const listProviderReviews = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const reviews = await ReviewService.listByProvider(req.params.providerId);
    return successResponse(res, reviews);
  } catch (error) {
    next(error);
  }
};

export const listCustomerReviews = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const reviews = await ReviewService.listByCustomer(req.user!._id.toString());
    return successResponse(res, reviews);
  } catch (error) {
    next(error);
  }
};
