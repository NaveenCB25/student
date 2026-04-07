'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { AppShell } from '@/components/ui/AppShell';
import { SummaryDisplay } from '@/components/SummaryDisplay';
import { useAuth } from '@/lib/AuthContext';
import { supabase } from '@/lib/supabaseClient';
import { Button } from '@/components/ui/Button';
import { Loader } from '@/components/ui/Loader';
import { FileText } from 'lucide-react';
import toast from 'react-hot-toast';

export default function SummarizerPage() {
  const { user } = useAuth();
  const params = useSearchParams();
  const [notes, setNotes] = useState([]);
  const [selectedNote, setSelectedNote] = useState(params.get('noteId') || '');
  const [result, setResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!user) return;
    supabase.from('notes').select('id, file_name, extracted_text').eq('user_id', user.id).order('created_at', { ascending: false }).then(({ data }) => {
      setNotes(data || []);
    });
  }, [user]);

  const handleSummarize = async () => {
    const note = notes.find((item) => item.id === selectedNote);
    if (!note) return;

    setIsLoading(true);
    setResult(null);

    try {
      const res = await fetch('/api/summarize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: note.extracted_text }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setResult(data);
    } catch (error) {
      toast.error(`Error generating summary: ${error.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AppShell
      title="AI Summarizer"
      subtitle="Choose any uploaded note and condense it into a clean summary plus revision bullets."
      badge="Condense"
      actions={<Button onClick={handleSummarize} disabled={!selectedNote || isLoading}>{isLoading ? 'Working...' : 'Generate summary'}</Button>}
    >
      <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
        <div className="section-card rounded-[28px] p-6">
          <p className="page-header-label">Source</p>
          <h2 className="mt-3 text-2xl font-semibold text-white">Select a document</h2>
          <p className="mt-2 text-sm leading-7 text-textMuted">The summarizer uses the stored extracted text from your uploaded PDFs.</p>
          <div className="mt-6">
            <label className="neo-label">Study material</label>
            <select className="neo-input" value={selectedNote} onChange={(e) => setSelectedNote(e.target.value)}>
              <option value="">Choose a note</option>
              {notes.map((note) => (
                <option key={note.id} value={note.id}>{note.file_name}</option>
              ))}
            </select>
          </div>
        </div>

        <div>
          {isLoading ? <Loader label="Summarizing your document..." /> : result ? <SummaryDisplay summary={result.summary} bullets={result.bullets} /> : (
            <div className="flex min-h-[360px] flex-col items-center justify-center rounded-[28px] border border-dashed border-border bg-surface/40 p-10 text-center text-textMuted">
              <FileText className="h-14 w-14 text-primary" />
              <p className="mt-5 text-base text-textSecondary">Pick a note and the summary will appear here.</p>
            </div>
          )}
        </div>
      </div>
    </AppShell>
  );
}
