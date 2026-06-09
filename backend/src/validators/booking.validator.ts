import { body } from 'express-validator';

export const createBookingValidator = [
  body('service').notEmpty().withMessage('Service ID is required'),
  body('provider').notEmpty().withMessage('Provider ID is required'),
  body('scheduledAt').isISO8601().withMessage('Valid scheduled date is required'),
  body('price').isNumeric().withMessage('Price must be numeric'),
  body('notes').optional().isString(),
];

export const updateBookingValidator = [
  body('status').optional().isIn(['accepted', 'inProgress', 'completed', 'cancelled']).withMessage('Invalid status'),
];
