import { Router } from 'express';
import { createService, updateService, deleteService, getService, listServices } from '../controllers/service.controller';
import { authenticate, authorize } from '../middleware/auth.middleware';
import { validateRequest } from '../middleware/validate.middleware';
import { serviceCreateValidator, serviceUpdateValidator } from '../validators/service.validator';

const router = Router();

router.get('/', listServices);
router.get('/:id', getService);
router.post('/', authenticate, authorize('provider', 'admin'), serviceCreateValidator, validateRequest, createService);
router.patch('/:id', authenticate, authorize('provider', 'admin'), serviceUpdateValidator, validateRequest, updateService);
router.delete('/:id', authenticate, authorize('provider', 'admin'), deleteService);

export default router;
