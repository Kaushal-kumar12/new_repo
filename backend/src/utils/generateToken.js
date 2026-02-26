import jwt from 'jsonwebtoken';

export const generateToken = (user) =>
  jwt.sign(
    { id: user._id, role: user.role, userId: user.userId },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  );
