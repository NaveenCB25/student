'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/lib/AuthContext';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import toast from 'react-hot-toast';

export default function SignUp() {
  const [formData, setFormData] = useState({ email: '', password: '', fullName: '' });
  const [loading, setLoading] = useState(false);
  const { signUp } = useAuth();
  const router = useRouter();

  const handleSignUp = async (event) => {
    event.preventDefault();
    setLoading(true);
    try {
      const { error } = await signUp({
        email: formData.email,
        password: formData.password,
        options: { data: { full_name: formData.fullName } },
      });
      if (error) throw error;
      toast.success('Registration successful. Please sign in.');
      router.push('/login');
    } catch (error) {
      toast.error(error.message || 'Failed to sign up.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-shell flex min-h-screen items-center justify-center px-4 py-8">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-[32px] border border-border bg-surface/50 shadow-[0_30px_80px_rgba(0,0,0,0.28)] lg:grid-cols-[1fr_0.9fr]">
        <div className="hidden bg-gradient-to-br from-accent/15 via-bg to-primary/15 p-10 lg:block">
          <p className="page-header-label">Get started</p>
          <h1 className="mt-4 text-5xl font-bold tracking-[-0.05em] text-white">Create your connected study hub.</h1>
          <p className="mt-5 max-w-md text-sm leading-8 text-textMuted">Your account will let the dashboard personalize notes, flashcards, summaries, chat history, and placement data.</p>
        </div>
        <div className="p-6 md:p-10">
          <p className="page-header-label">Student AI Hub</p>
          <h2 className="mt-3 text-3xl font-semibold text-white">Create account</h2>
          <form onSubmit={handleSignUp} className="mt-8 space-y-5">
            <div>
              <label className="neo-label">Full name</label>
              <input className="neo-input" type="text" required value={formData.fullName} onChange={(e) => setFormData((prev) => ({ ...prev, fullName: e.target.value }))} placeholder="Your name" />
            </div>
            <div>
              <label className="neo-label">Email</label>
              <input className="neo-input" type="email" required value={formData.email} onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))} placeholder="student@college.edu" />
            </div>
            <div>
              <label className="neo-label">Password</label>
              <input className="neo-input" type="password" required value={formData.password} onChange={(e) => setFormData((prev) => ({ ...prev, password: e.target.value }))} placeholder="Create password" />
            </div>
            <Button type="submit" isLoading={loading} className="w-full py-3">{loading ? 'Creating account...' : 'Create account'}</Button>
          </form>
          <p className="mt-6 text-sm text-textMuted">Already have an account? <Link href="/login" className="font-semibold text-primary">Sign in</Link></p>
        </div>
      </div>
    </div>
  );
}

