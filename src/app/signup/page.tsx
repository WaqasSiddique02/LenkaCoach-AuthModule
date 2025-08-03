'use client';

import { useState, FormEvent } from 'react';
import './styles.css';

export default function SignupPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [showOtp, setShowOtp] = useState(false);
  const [message, setMessage] = useState('');

  const validateEmail = (email: string) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const handleSignup = async (e: FormEvent) => {
    e.preventDefault();
    if (!validateEmail(email)) {
      setMessage('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setMessage('Password must be at least 6 characters.');
      return;
    }

    const res = await fetch('/api/signup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();
    if (res.ok) {
      setMessage('OTP sent to your email!');
      setShowOtp(true);
    } else {
      setMessage(data.message || 'Signup failed.');
    }
  };

  const handleOtpSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const otpValue = otp.join('');
    if (otpValue.length !== 6) {
      setMessage('Please enter a 6-digit OTP.');
      return;
    }

    const res = await fetch('/api/verify-otp', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, otp: otpValue }),
    });

    const data = await res.json();
    if (res.ok) {
      setMessage('Signup successful! Redirecting...');
      // Add redirect logic here (e.g., window.location.href = '/dashboard')
    } else {
      setMessage(data.message || 'Invalid OTP.');
    }
  };

  const handleOtpChange = (index: number, value: string) => {
    const newOtp = [...otp];
    newOtp[index] = value.slice(0, 1); // Limit to 1 character
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      if (nextInput) nextInput.focus();
    }
  };

  return (
    <div className="signup-container">
      <h1>WeeShare</h1>
      <h2>Create an Account!</h2>
      <p>Create a new account here.</p>
      {!showOtp ? (
        <form onSubmit={handleSignup}>
          <input
            type="email"
            placeholder="Example@gmail.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit">Sign Up</button>
          {message && <p className="message">{message}</p>}
        </form>
      ) : (
        <div className="otp-container">
          <div className="otp-inputs">
            {otp.map((digit, index) => (
              <input
                key={index}
                id={`otp-${index}`}
                type="text"
                maxLength={1}
                value={digit}
                onChange={(e) => handleOtpChange(index, e.target.value)}
                required
              />
            ))}
          </div>
          <button onClick={handleOtpSubmit}>Verify OTP</button>
          {message && <p className="message">{message}</p>}
        </div>
      )}
    </div>
  );
}
