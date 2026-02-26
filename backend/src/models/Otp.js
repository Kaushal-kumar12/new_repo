import mongoose from 'mongoose';

const otpSchema = new mongoose.Schema(
  {
    phone: { type: String, required: true },
    otp: { type: String, required: true },
    expiry: { type: Date, required: true },
    attempts: { type: Number, default: 0 }
  },
  { timestamps: true }
);

otpSchema.index({ expiry: 1 }, { expireAfterSeconds: 0 });

export default mongoose.model('Otp', otpSchema);
