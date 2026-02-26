import twilio from 'twilio';
import Otp from '../models/Otp.js';

const twilioClient = process.env.TWILIO_ACCOUNT_SID
  ? twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN)
  : null;

export const createOtp = async (phone) => {
  const otp = `${Math.floor(100000 + Math.random() * 900000)}`;
  const mins = Number(process.env.OTP_EXPIRY_MINUTES || 10);
  const expiry = new Date(Date.now() + mins * 60 * 1000);

  await Otp.create({ phone, otp, expiry });

  if (twilioClient) {
    await twilioClient.messages.create({
      body: `Your wedding album OTP is ${otp}. It expires in ${mins} minutes.`,
      from: process.env.TWILIO_PHONE,
      to: phone
    });
  } else {
    console.log(`OTP for ${phone}: ${otp}`);
  }
};

export const verifyOtp = async (phone, otp) => {
  const record = await Otp.findOne({ phone, otp }).sort({ createdAt: -1 });
  if (!record || record.expiry < new Date()) return false;
  await Otp.deleteMany({ phone });
  return true;
};
