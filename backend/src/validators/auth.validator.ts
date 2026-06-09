import { body } from 'express-validator';

export const registerCustomerValidator = [
  body('name').notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('password').isLength({ min: 8 }).withMessage('Password must be at least 8 characters'),
  body('phone').optional().isString(),
];

export const registerProviderValidator = [
  ...registerCustomerValidator,
  body('companyName').notEmpty().withMessage('Company name is required'),
  body('description').notEmpty().withMessage('Description is required'),
  body('categories').isArray({ min: 1 }).withMessage('At least one category is required'),
  body('hourlyRate').isNumeric().withMessage('Hourly rate must be numeric'),
  body('location').notEmpty().withMessage('Location is required'),
];

export const loginValidator = [
  body('email').isEmail().withMessage('Valid email is required'),
  body('password').notEmpty().withMessage('Password is required'),
];

export const forgotPasswordValidator = [
  body('email').isEmail().withMessage('Valid email is required'),
];

export const resetPasswordValidator = [
  body('token').notEmpty().withMessage('Reset token is required'),
  body('password').isLength({ min: 8 }).withMessage('Password must be at least 8 characters'),
];
