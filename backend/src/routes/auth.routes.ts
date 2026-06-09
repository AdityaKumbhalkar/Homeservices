import { Router } from 'express';
import {
  registerCustomer,
  registerProvider,
  login,
  logout,
  forgotPassword,
  resetPassword,
  verifyEmail,
} from '../controllers/auth.controller';
import { validateRequest } from '../middleware/validate.middleware';
import { registerCustomerValidator, registerProviderValidator, loginValidator, forgotPasswordValidator, resetPasswordValidator } from '../validators/auth.validator';

const router = Router();

router.post('/register/customer', registerCustomerValidator, validateRequest, registerCustomer);
router.post('/register/provider', registerProviderValidator, validateRequest, registerProvider);
router.post('/login', loginValidator, validateRequest, login);
router.post('/logout', logout);
router.post('/forgot-password', forgotPasswordValidator, validateRequest, forgotPassword);
router.post('/reset-password', resetPasswordValidator, validateRequest, resetPassword);
router.get('/verify-email', verifyEmail);

export default router;
