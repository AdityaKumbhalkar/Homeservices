import { Router } from 'express';
import { initPayment, verifyPayment } from '../controllers/payment.controller';
import { authenticate } from '../middleware/auth.middleware';

const router = Router();

router.post('/initiate', authenticate, initPayment);
router.post('/verify', verifyPayment);

export default router;
