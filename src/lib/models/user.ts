import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  otp: { type: String, required: false }, // Temporary OTP storage
  otpExpires: { type: Date, required: false }, // OTP expiration time
});

export default mongoose.models.User || mongoose.model('User', userSchema);
