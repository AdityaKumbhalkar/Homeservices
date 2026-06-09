import { Router } from 'express';
import { createReview, listProviderReviews, listCustomerReviews } from '../controllers/review.controller';
import { authenticate } from '../middleware/auth.middleware';
import { validateRequest } from '../middleware/validate.middleware';
import { reviewValidator } from '../validators/review.validator';

const router = Router();

router.post('/', authenticate, validateRequest, reviewValidator, createReview);
router.get('/provider/:providerId', listProviderReviews);
router.get('/customer/me', authenticate, listCustomerReviews);

export default router;
