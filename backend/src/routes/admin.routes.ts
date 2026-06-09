import { Router } from 'express';
import { authorize, authenticate } from '../middleware/auth.middleware';
import { listUsers, listProviders, approveProvider, blockUser, unblockUser, listBookingsForAdmin } from '../controllers/admin.controller';

const router = Router();

router.use(authenticate, authorize('admin'));
router.get('/users', listUsers);
router.get('/providers', listProviders);
router.post('/providers/:id/approve', approveProvider);
router.post('/users/:id/block', blockUser);
router.post('/users/:id/unblock', unblockUser);
router.get('/bookings', listBookingsForAdmin);

export default router;
