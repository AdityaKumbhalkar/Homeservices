import { body } from 'express-validator';

export const updateProviderValidator = [
  body('companyName').optional().isString(),
  body('description').optional().isString(),
  body('categories').optional().isArray(),
  body('hourlyRate').optional().isNumeric(),
  body('location').optional().isString(),
  body('availability').optional().isBoolean(),
];
