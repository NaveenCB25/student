'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { FileText, ArrowRight, Sparkles } from 'lucide-react';
import { AppShell } from '@/components/ui/AppShell';
import { Card } from '@/components/ui/Card';
import { useAuth } from '@/lib/AuthContext';
import { supabase } from '@/lib/supabaseClient';
import { quickActions } from '@/lib/frontend/siteData';

export default function Dashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState({ notes: 0, flashcards: 0 });
  const [recentNotes, setRecentNotes] = useState([]);

  useEffect(() => {
    if (!user) return;

    async function loadStats() {
      const [{ count: notesCount }, { count: flashcardsCount }, { data: notes }] = await Promise.all([
        supabase.from('notes').select('*', { count: 'exact', head: true }).eq('user_id', user.id),
        supabase.from('flashcards').select('*', { count: 'exact', head: true }).eq('user_id', user.id),
        supabase.from('notes').select('id, file_name, created_at, extracted_text').eq('user_id', user.id).order('created_at', { ascending: false }).limit(4),
      ]);

      setStats({ notes: notesCount || 0, flashcards: flashcardsCount || 0 });
      setRecentNotes(notes || []);
    }

    loadStats();
  }, [user]);

  return (
    <AppShell
      title="Dashboard"
      subtitle="Your preview-inspired study cockpit is now connected to the live backend routes and organized into cleaner frontend and backend modules."
      badge="Command center"
    >
      <section className="section-card mesh-highlight rounded-[30px] px-6 py-7 md:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="page-header-label">Overview</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white md:text-4xl">Welcome back, {user?.user_metadata?.full_name || 'Student'}.</h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-textMuted md:text-base">Use the quick actions below to jump into your next study session. Everything routes through the API layer, so your providers stay server-side.</p>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:min-w-[340px]">
            <Card className="relative overflow-hidden rounded-[24px] bg-gradient-to-br from-primary/10 to-surface">
              <div className="stat-orb bg-primary" />
              <p className="text-sm text-textMuted">Notes uploaded</p>
              <p className="mt-3 text-4xl font-bold text-white">{stats.notes}</p>
              <p className="mt-2 text-xs text-primary">Ready for AI processing</p>
            </Card>
            <Card className="relative overflow-hidden rounded-[24px] bg-gradient-to-br from-accent/15 to-surface">
              <div className="stat-orb bg-accent" />
              <p className="text-sm text-textMuted">Flashcards saved</p>
              <p className="mt-3 text-4xl font-bold text-white">{stats.flashcards}</p>
              <p className="mt-2 text-xs text-violet-300">Revision deck growing</p>
            </Card>
          </div>
        </div>
      </section>

      <section className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {quickActions.map(({ title, href, icon: Icon, text }) => (
          <Link key={href} href={href}>
            <Card hover className="h-full rounded-[24px]">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-border bg-surface/80 text-primary">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-lg font-semibold text-white">{title}</h3>
              <p className="mt-2 text-sm leading-7 text-textMuted">{text}</p>
              <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-primary">
                Open tool
                <ArrowRight className="h-4 w-4" />
              </div>
            </Card>
          </Link>
        ))}
      </section>

      <section className="mt-6 grid gap-6 xl:grid-cols-[1.3fr_0.7fr]">
        <Card className="rounded-[28px]">
          <div className="mb-5 flex items-center gap-3">
            <div className="rounded-2xl bg-primary/10 p-3 text-primary"><FileText className="h-5 w-5" /></div>
            <div>
              <h3 className="text-xl font-semibold text-white">Recent uploads</h3>
              <p className="text-sm text-textMuted">Pick up where you left off.</p>
            </div>
          </div>

          <div className="space-y-3">
            {recentNotes.length > 0 ? recentNotes.map((note) => (
              <div key={note.id} className="rounded-2xl border border-border bg-surface/60 p-4">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                  <div>
                    <p className="text-sm font-semibold text-white">{note.file_name}</p>
                    <p className="mt-1 text-xs text-textMuted">Added {new Date(note.created_at).toLocaleString()}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Link href={`/summarizer?noteId=${note.id}`} className="metric-pill">Summarize</Link>
                    <Link href={`/flashcards?noteId=${note.id}`} className="metric-pill">Flashcards</Link>
                  </div>
                </div>
              </div>
            )) : (
              <div className="rounded-2xl border border-dashed border-border bg-surface/35 p-8 text-center text-textMuted">
                No notes yet. Upload your first PDF to activate the study tools.
              </div>
            )}
          </div>
        </Card>

        <Card className="rounded-[28px] bg-gradient-to-br from-accent/10 via-surface to-surface">
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-accent/10 p-3 text-violet-300"><Sparkles className="h-5 w-5" /></div>
            <div>
              <h3 className="text-xl font-semibold text-white">Study flow</h3>
              <p className="text-sm text-textMuted">A clean path through the tools.</p>
            </div>
          </div>
          <div className="mt-6 space-y-4 text-sm leading-7 text-textSecondary">
            <div className="rounded-2xl border border-border bg-surface/55 p-4">1. Upload a PDF and extract text into Supabase.</div>
            <div className="rounded-2xl border border-border bg-surface/55 p-4">2. Generate a summary for quick revision notes.</div>
            <div className="rounded-2xl border border-border bg-surface/55 p-4">3. Turn the same material into flashcards and tutor prompts.</div>
            <div className="rounded-2xl border border-border bg-surface/55 p-4">4. Use placement mode to track interview readiness.</div>
          </div>
        </Card>
      </section>
    </AppShell>
  );
}
