import express from 'express';
import {
  approvePhoto,
  createClient,
  dashboardStats,
  listClients,
  resetClientPassword,
  toggleClientStatus
} from '../controllers/adminController.js';
import { adminOnly, protect } from '../middleware/authMiddleware.js';

const router = express.Router();
router.use(protect, adminOnly);

router.get('/stats', dashboardStats);
router.get('/clients', listClients);
router.post('/clients', createClient);
router.patch('/clients/:clientId/toggle-active', toggleClientStatus);
router.patch('/clients/:clientId/reset-password', resetClientPassword);
router.patch('/photos/:photoId/approve', approvePhoto);

export default router;
