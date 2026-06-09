import { body } from 'express-validator';

export const serviceCreateValidator = [
  body('title').notEmpty().withMessage('Service title is required'),
  body('description').notEmpty().withMessage('Service description is required'),
  body('category').notEmpty().withMessage('Category is required'),
  body('price').isNumeric().withMessage('Price must be numeric'),
  body('durationMinutes').isNumeric().withMessage('Duration must be numeric'),
  body('provider').notEmpty().withMessage('Provider ID is required'),
];

export const serviceUpdateValidator = [
  body('title').optional().isString(),
  body('description').optional().isString(),
  body('category').optional().isString(),
  body('price').optional().isNumeric(),
  body('durationMinutes').optional().isNumeric(),
  body('active').optional().isBoolean(),
];
