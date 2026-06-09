import { Router } from 'express';
import { getProviderProfile, updateProviderProfile, listProviders, setProviderAvailability, uploadProviderImage } from '../controllers/provider.controller';
import { authenticate, authorize } from '../middleware/auth.middleware';

const router = Router();

router.get('/', listProviders);
router.get('/me', authenticate, authorize('provider'), getProviderProfile);
router.patch('/me', authenticate, authorize('provider'), updateProviderProfile);
router.patch('/me/availability', authenticate, authorize('provider'), setProviderAvailability);
router.post('/me/images', authenticate, authorize('provider'), uploadProviderImage);

export default router;
