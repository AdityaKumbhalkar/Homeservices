import { body } from 'express-validator';

export const reviewValidator = [
  body('booking').notEmpty().withMessage('Booking ID is required'),
  body('provider').notEmpty().withMessage('Provider ID is required'),
  body('rating').isInt({ min: 1, max: 5 }).withMessage('Rating must be between 1 and 5'),
  body('comment').notEmpty().withMessage('Comment is required'),
];
