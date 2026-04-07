'use client';

import { useRef, useState } from 'react';
import { Upload, FileText, X, Sparkles, CheckCircle2 } from 'lucide-react';
import { Button } from './ui/Button';
import { useAuth } from '@/lib/AuthContext';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';

export function PDFUploader() {
  const [file, setFile] = useState(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef(null);
  const { user } = useAuth();
  const router = useRouter();

  const assignFile = (candidate) => {
    if (candidate && candidate.type === 'application/pdf') {
      setFile(candidate);
      return;
    }
    toast.error('Please upload a valid PDF file.');
  };

  const handleUpload = async () => {
    if (!file || !user) return;

    setIsUploading(true);
    const formData = new FormData();
    formData.append('file', file);
    formData.append('userId', user.id);

    try {
      const response = await fetch('/api/upload', { method: 'POST', body: formData });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error);
      toast.success('File uploaded and processed successfully.');
      router.push('/dashboard');
    } catch (error) {
      toast.error(error.message || 'Upload failed.');
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragOver(true);
        }}
        onDragLeave={() => setIsDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragOver(false);
          assignFile(e.dataTransfer.files?.[0]);
        }}
        onClick={() => fileInputRef.current?.click()}
        className={`section-card cursor-pointer rounded-[30px] p-8 text-center transition-all duration-200 ${isDragOver ? 'border-primary/50 bg-primary/5 shadow-[0_0_40px_rgba(0,229,255,0.14)]' : 'hover:border-primary/30 hover:bg-surface/75'}`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf"
          className="hidden"
          onChange={(e) => assignFile(e.target.files?.[0])}
        />
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-[24px] border border-border bg-surface/70 text-primary">
          <Upload className="h-9 w-9" />
        </div>
        <p className="page-header-label mt-6">Upload zone</p>
        <h2 className="mt-3 text-3xl font-semibold text-white">Drop your PDF here</h2>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-textMuted md:text-base">We will extract the text, upload the original file to storage, and make it available for summaries, flashcards, and chat prompts.</p>
        <div className="mt-8 flex justify-center">
          <Button variant="secondary">Browse PDF</Button>
        </div>
      </div>

      <div className="section-card rounded-[30px] p-6">
        <p className="page-header-label">Pipeline</p>
        <h3 className="mt-3 text-2xl font-semibold text-white">What happens next</h3>
        <div className="mt-6 space-y-4 text-sm leading-7 text-textSecondary">
          <div className="rounded-2xl border border-border bg-surface/50 p-4">1. PDF text is parsed on the server.</div>
          <div className="rounded-2xl border border-border bg-surface/50 p-4">2. File metadata is saved to Supabase.</div>
          <div className="rounded-2xl border border-border bg-surface/50 p-4">3. The extracted content becomes available to every AI tool.</div>
        </div>

        {file ? (
          <div className="mt-6 rounded-[24px] border border-primary/25 bg-gradient-to-br from-primary/10 to-surface p-5">
            <div className="flex items-start justify-between gap-4">
              <div className="flex gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-primary/25 bg-primary/10 text-primary">
                  <FileText className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{file.name}</p>
                  <p className="mt-1 text-xs text-textMuted">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                </div>
              </div>
              <button type="button" onClick={() => setFile(null)} className="rounded-xl border border-border bg-surface/70 p-2 text-textMuted transition hover:text-white" disabled={isUploading}>
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              <div className="metric-pill"><Sparkles className="h-3.5 w-3.5" /> Ready for extraction</div>
              <div className="metric-pill"><CheckCircle2 className="h-3.5 w-3.5" /> Backend connected</div>
            </div>

            <div className="mt-6 flex gap-3">
              <Button variant="ghost" onClick={() => setFile(null)} disabled={isUploading}>Remove</Button>
              <Button onClick={handleUpload} isLoading={isUploading}>{isUploading ? 'Processing...' : 'Upload and process'}</Button>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}

