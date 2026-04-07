'use client';

import { useAuth } from '@/lib/AuthContext';
import { Bell, Sparkles, User } from 'lucide-react';

export function Navbar({ title, subtitle, badge = 'Student workspace', actions }) {
  const { user } = useAuth();
  const fullName = user?.user_metadata?.full_name || 'Student';

  return (
    <header className="glass-panel sticky top-0 z-20 border-b border-border/80 px-4 py-4 md:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <div className="mb-2 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.28em] text-textMuted">
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            {badge}
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-white md:text-3xl">{title}</h1>
          <p className="mt-1 max-w-2xl text-sm text-textMuted md:text-base">{subtitle}</p>
        </div>

        <div className="flex items-center gap-3 self-start lg:self-auto">
          {actions}
          <div className="hidden items-center gap-3 rounded-2xl border border-border bg-surface/70 px-4 py-2.5 md:flex">
            <div className="rounded-xl border border-border bg-bg/80 p-2 text-primary">
              <Bell className="h-4 w-4" />
            </div>
            <div className="text-right">
              <p className="text-sm font-semibold text-white">{fullName}</p>
              <p className="text-xs text-textMuted">{user?.email || 'Set up your account'}</p>
            </div>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-gradient-to-br from-primary/20 to-accent/20 text-primary">
              <User className="h-5 w-5" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
