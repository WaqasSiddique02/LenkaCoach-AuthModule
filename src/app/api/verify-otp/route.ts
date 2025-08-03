import { NextResponse } from 'next/server';
import User from '@/lib/models/user';
import connectDB from '@/lib/mongodb';

export async function POST(request: Request) {
  await connectDB();
  const { email, otp } = await request.json();

  const user = await User.findOne({ email });
  if (!user) {
    return NextResponse.json({ message: 'User not found' }, { status: 400 });
  }

  if (user.otp !== otp || new Date() > user.otpExpires) {
    return NextResponse.json({ message: 'Invalid or expired OTP' }, { status: 400 });
  }

  // Clear OTP fields and mark as verified
  user.otp = undefined;
  user.otpExpires = undefined;
  await user.save();

  return NextResponse.json({ message: 'Signup successful' }, { status: 200 });
}