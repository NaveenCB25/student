'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { AppShell } from '@/components/ui/AppShell';
import { FlashcardViewer } from '@/components/FlashcardViewer';
import { useAuth } from '@/lib/AuthContext';
import { supabase } from '@/lib/supabaseClient';
import { Button } from '@/components/ui/Button';
import { Loader } from '@/components/ui/Loader';
import { Layers } from 'lucide-react';
import toast from 'react-hot-toast';

export default function FlashcardsPage() {
  const { user } = useAuth();
  const params = useSearchParams();
  const [notes, setNotes] = useState([]);
  const [selectedNote, setSelectedNote] = useState(params.get('noteId') || '');
  const [flashcards, setFlashcards] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!user) return;
    supabase.from('notes').select('id, file_name, extracted_text').eq('user_id', user.id).order('created_at', { ascending: false }).then(({ data }) => {
      setNotes(data || []);
    });
  }, [user]);

  const handleGenerate = async () => {
    const note = notes.find((item) => item.id === selectedNote);
    if (!note || !user) return;

    setIsLoading(true);
    setFlashcards([]);

    try {
      const res = await fetch('/api/flashcards', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: note.extracted_text, userId: user.id, noteId: note.id }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setFlashcards(data.flashcards || []);
      if (!data.flashcards?.length) {
        toast.error('No flashcards could be generated from this material.');
      }
    } catch (error) {
      toast.error(`Error generating flashcards: ${error.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AppShell
      title="AI Flashcards"
      subtitle="Build a focused revision deck from any uploaded note and move through it with a cleaner study interface."
      badge="Revise"
      actions={<Button onClick={handleGenerate} disabled={!selectedNote || isLoading}>{isLoading ? 'Generating...' : 'Generate cards'}</Button>}
    >
      <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
        <div className="section-card rounded-[28px] p-6">
          <p className="page-header-label">Deck source</p>
          <h2 className="mt-3 text-2xl font-semibold text-white">Choose a note</h2>
          <p className="mt-2 text-sm leading-7 text-textMuted">The backend turns the extracted text into question and answer pairs, then stores them for your account.</p>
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
          {isLoading ? <Loader label="Generating flashcards..." /> : flashcards.length > 0 ? <FlashcardViewer flashcards={flashcards} /> : (
            <div className="flex min-h-[420px] flex-col items-center justify-center rounded-[28px] border border-dashed border-border bg-surface/40 p-10 text-center text-textMuted">
              <Layers className="h-14 w-14 text-primary" />
              <p className="mt-5 text-base text-textSecondary">Pick a note to generate a study deck.</p>
            </div>
          )}
        </div>
      </div>
    </AppShell>
  );
}
