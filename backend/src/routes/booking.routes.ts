import { Router } from 'express';
import {
  createBooking,
  getBooking,
  listBookings,
  updateBookingStatus,
  cancelBooking,
  completeBooking,
} from '../controllers/booking.controller';
import { authenticate, authorize } from '../middleware/auth.middleware';
import { validateRequest } from '../middleware/validate.middleware';
import { createBookingValidator, updateBookingValidator } from '../validators/booking.validator';

const router = Router();

router.post('/', authenticate, authorize('customer'), createBookingValidator, validateRequest, createBooking);
router.get('/', authenticate, listBookings);
router.get('/:id', authenticate, getBooking);
router.patch('/:id/status', authenticate, authorize('provider', 'admin'), updateBookingValidator, validateRequest, updateBookingStatus);
router.post('/:id/cancel', authenticate, cancelBooking);
router.post('/:id/complete', authenticate, authorize('provider'), completeBooking);

export default router;
