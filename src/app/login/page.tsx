'use client';

import { useState, FormEvent } from 'react';
import './styles.css';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const router = useRouter();

  const validateEmail = (email: string) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    if (!validateEmail(email)) {
      setMessage('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setMessage('Password must be at least 6 characters.');
      return;
    }

    const res = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();
    if (res.ok) {
      setMessage('Login successful! Redirecting...');
      // Redirect to home page (to be provided later)
      setTimeout(() => router.push('/home'), 1000); // Adjust '/home' when you provide the home page
    } else {
      setMessage(data.message || 'Login failed.');
    }
  };

  return (
    <div className="login-container">
      <div className="logo-container">
        <h1>WeeShare</h1>
      </div>
      <div className="form-content">
        <h2>Welcome Back! 😄</h2>
        <p>Sign in to your dashboard & start tracking your analytics.</p>
      </div>
      <form onSubmit={handleLogin} className="space-y-4">
        <div className="form-group">
          <input
            type="email"
            placeholder="Example@gmail.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <a href="/forgot-password" className="form-group">
            Forgot Password?
          </a>
        </div>
        <button type="submit" className="submit-button">
          Sign In
        </button>
        {message && <p className="message">{message}</p>}
      </form>
    </div>
  );
}