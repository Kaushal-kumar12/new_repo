import User from '../models/User.js';
import { createOtp, verifyOtp } from '../services/otpService.js';
import { generateToken } from '../utils/generateToken.js';

export const loginWithPassword = async (req, res) => {
  const { userId, password } = req.body;
  const user = await User.findOne({ userId });

  if (!user || !user.isActive || !(await user.comparePassword(password))) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  user.lastLoginAt = new Date();
  await user.save();
  return res.json({ token: generateToken(user), user });
};

export const requestOtpLogin = async (req, res) => {
  const { phone } = req.body;
  const user = await User.findOne({ phone, isActive: true });
  if (!user) return res.status(404).json({ message: 'Account not found' });
  await createOtp(phone);
  return res.json({ message: 'OTP sent successfully' });
};

export const verifyOtpLogin = async (req, res) => {
  const { phone, otp } = req.body;
  const valid = await verifyOtp(phone, otp);
  if (!valid) return res.status(400).json({ message: 'Invalid OTP' });

  const user = await User.findOne({ phone, isActive: true });
  user.lastLoginAt = new Date();
  await user.save();

  return res.json({ token: generateToken(user), user });
};

export const forgotPasswordOtp = async (req, res) => {
  const { phone } = req.body;
  const user = await User.findOne({ phone });
  if (!user) return res.status(404).json({ message: 'User not found' });
  await createOtp(phone);
  return res.json({ message: 'Reset OTP sent' });
};

export const resetPasswordWithOtp = async (req, res) => {
  const { phone, otp, newPassword } = req.body;
  const valid = await verifyOtp(phone, otp);
  if (!valid) return res.status(400).json({ message: 'Invalid OTP' });

  const user = await User.findOne({ phone });
  user.password = newPassword;
  await user.save();
  return res.json({ message: 'Password reset successful' });
};

export const me = async (req, res) => res.json(req.user);
