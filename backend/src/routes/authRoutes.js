import express from 'express';
import {
  forgotPasswordOtp,
  loginWithPassword,
  me,
  requestOtpLogin,
  resetPasswordWithOtp,
  verifyOtpLogin
} from '../controllers/authController.js';
import { protect } from '../middleware/authMiddleware.js';
import { authLimiter } from '../middleware/rateLimiters.js';

const router = express.Router();

router.post('/login', authLimiter, loginWithPassword);
router.post('/otp/request', authLimiter, requestOtpLogin);
router.post('/otp/verify', authLimiter, verifyOtpLogin);
router.post('/forgot-password', authLimiter, forgotPasswordOtp);
router.post('/reset-password', authLimiter, resetPasswordWithOtp);
router.get('/me', protect, me);

export default router;
