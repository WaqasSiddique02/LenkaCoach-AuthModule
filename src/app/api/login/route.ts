import { NextResponse } from 'next/server';
import bcrypt from 'bcrypt';
import User from '@/lib/models/user';
import connectDB from '@/lib/mongodb';

export async function POST(request: Request) {
  await connectDB();
  const { email, password } = await request.json();

  // Validate email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return NextResponse.json({ message: 'Invalid email address' }, { status: 400 });
  }

  // Find user
  const user = await User.findOne({ email });
  if (!user) {
    return NextResponse.json({ message: 'User not found' }, { status: 400 });
  }

  // Verify password
  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    return NextResponse.json({ message: 'Invalid password' }, { status: 400 });
  }

  return NextResponse.json({ message: 'Login successful' }, { status: 200 });
}