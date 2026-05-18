import { Router } from 'express';
import {
  getLeads,
  getLead,
  createLead,
  updateLead,
  deleteLead,
  exportLeads,
  getStats,
} from '../controllers/lead.controller';
import { protect, restrictTo } from '../middleware/auth.middleware';
import { validate } from '../middleware/validate.middleware';
import { createLeadSchema, updateLeadSchema } from '../utils/validators';

const router = Router();

// All routes require authentication
router.use(protect);

router.get('/stats', getStats);
router.get('/export', exportLeads);

router.route('/')
  .get(getLeads)
  .post(validate(createLeadSchema), createLead);

router.route('/:id')
  .get(getLead)
  .put(validate(updateLeadSchema), updateLead)
  .delete(restrictTo('admin'), deleteLead);

export default router;
