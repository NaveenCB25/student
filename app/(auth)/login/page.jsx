'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/lib/AuthContext';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import toast from 'react-hot-toast';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { signIn } = useAuth();
  const router = useRouter();

  const handleLogin = async (event) => {
    event.preventDefault();
    setLoading(true);
    try {
      const { error } = await signIn({ email, password });
      if (error) throw error;
      toast.success('Logged in successfully.');
      router.push('/dashboard');
    } catch (error) {
      toast.error(error.message || 'Failed to login.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-shell flex min-h-screen items-center justify-center px-4 py-8">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-[32px] border border-border bg-surface/50 shadow-[0_30px_80px_rgba(0,0,0,0.28)] lg:grid-cols-[1fr_0.9fr]">
        <div className="hidden bg-gradient-to-br from-primary/15 via-bg to-accent/15 p-10 lg:block">
          <p className="page-header-label">Welcome back</p>
          <h1 className="mt-4 text-5xl font-bold tracking-[-0.05em] text-white">Sign in to your study workspace.</h1>
          <p className="mt-5 max-w-md text-sm leading-8 text-textMuted">Access the same preview-style dashboard you asked for, now connected to uploads, summaries, flashcards, chat, and placement analysis.</p>
        </div>
        <div className="p-6 md:p-10">
          <p className="page-header-label">Student AI Hub</p>
          <h2 className="mt-3 text-3xl font-semibold text-white">Sign in</h2>
          <form onSubmit={handleLogin} className="mt-8 space-y-5">
            <div>
              <label className="neo-label">Email</label>
              <input className="neo-input" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="student@college.edu" />
            </div>
            <div>
              <label className="neo-label">Password</label>
              <input className="neo-input" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter password" />
            </div>
            <Button type="submit" isLoading={loading} className="w-full py-3">{loading ? 'Signing in...' : 'Sign in'}</Button>
          </form>
          <p className="mt-6 text-sm text-textMuted">Need an account? <Link href="/signup" className="font-semibold text-primary">Create one</Link></p>
        </div>
      </div>
    </div>
  );
}

