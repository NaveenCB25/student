'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LogOut, Sparkles } from 'lucide-react';
import { useAuth } from '@/lib/AuthContext';
import { sidebarLinks } from '@/lib/frontend/siteData';

export function Sidebar() {
  const pathname = usePathname();
  const { signOut, user } = useAuth();

  return (
    <aside className="glass-panel w-full border-b border-border/80 lg:fixed lg:inset-y-0 lg:left-0 lg:w-[272px] lg:border-b-0 lg:border-r">
      <div className="flex h-full flex-col">
        <div className="border-b border-border/70 px-5 py-5">
          <Link href="/dashboard" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-primary-hover text-bg shadow-[0_0_22px_rgba(0,229,255,0.28)]">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.24em] text-white">Student AI Hub</p>
              <p className="mt-1 text-[11px] uppercase tracking-[0.22em] text-textMuted">Smart study cockpit</p>
            </div>
          </Link>
        </div>

        <div className="px-4 py-4">
          <div className="rounded-2xl border border-accent/25 bg-gradient-to-br from-accent/10 to-primary/10 px-4 py-3">
            <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-violet-200">AI status</p>
            <p className="text-sm text-textSecondary">Connected tools for upload, summaries, flashcards, tutoring, and placement planning.</p>
          </div>
        </div>

        <nav className="grid gap-2 px-4 pb-4 sm:grid-cols-2 lg:grid-cols-1 lg:overflow-y-auto">
          {sidebarLinks.map((link) => {
            const Icon = link.icon;
            const isActive = pathname === link.href;

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative rounded-2xl border px-4 py-3 transition-all duration-200 ${
                  isActive
                    ? 'border-primary/35 bg-gradient-to-r from-primary/10 to-transparent text-primary'
                    : 'border-transparent bg-transparent text-textSecondary hover:border-border hover:bg-surface/60 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${isActive ? 'bg-primary/10 text-primary' : 'bg-surface/70 text-textMuted'}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">{link.name}</p>
                    <p className="text-xs text-textMuted">{link.blip}</p>
                  </div>
                </div>
                {isActive ? <span className="absolute right-4 top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-primary shadow-[0_0_10px_rgba(0,229,255,0.8)]" /> : null}
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto border-t border-border/70 px-4 py-4">
          <div className="mb-3 rounded-2xl border border-border bg-surface/70 p-3">
            <p className="text-sm font-semibold text-white">{user?.user_metadata?.full_name || 'Student'}</p>
            <p className="mt-1 truncate text-xs text-textMuted">{user?.email || 'Sign in to sync your notes'}</p>
          </div>
          <button
            onClick={signOut}
            className="flex w-full items-center gap-3 rounded-2xl border border-border bg-surface/70 px-4 py-3 text-left text-textSecondary transition hover:border-danger/30 hover:bg-danger/10 hover:text-danger"
          >
            <LogOut className="h-4 w-4" />
            Sign out
          </button>
        </div>
      </div>
    </aside>
  );
}
