'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight, RotateCw } from 'lucide-react';
import { Button } from './ui/Button';

export function FlashcardViewer({ flashcards }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  if (!flashcards?.length) {
    return null;
  }

  const currentCard = flashcards[currentIndex];

  const move = (direction) => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + direction + flashcards.length) % flashcards.length);
    }, 140);
  };

  return (
    <div className="section-card rounded-[28px] p-6 md:p-8">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <p className="page-header-label">Revision deck</p>
          <h3 className="mt-2 text-2xl font-semibold text-white">Card {currentIndex + 1} of {flashcards.length}</h3>
        </div>
        <div className="flex gap-2">
          {flashcards.map((_, index) => (
            <span key={index} className={`h-2.5 w-8 rounded-full ${index === currentIndex ? 'bg-primary shadow-[0_0_14px_rgba(0,229,255,0.5)]' : 'bg-border'}`} />
          ))}
        </div>
      </div>

      <div className="perspective-1000 h-[360px] w-full cursor-pointer" onClick={() => setIsFlipped((value) => !value)}>
        <div className={`preserve-3d relative h-full w-full transition-transform duration-500 ${isFlipped ? 'rotate-y-180' : ''}`}>
          <div className="backface-hidden absolute inset-0 rounded-[28px] border border-border bg-gradient-to-br from-surface to-bg p-8 shadow-[0_24px_50px_rgba(0,0,0,0.22)]">
            <div className="flex h-full flex-col justify-between">
              <div>
                <p className="metric-pill">Question</p>
                <p className="mt-8 text-2xl font-semibold leading-relaxed text-white">{currentCard.question}</p>
              </div>
              <p className="flex items-center gap-2 text-sm text-textMuted"><RotateCw className="h-4 w-4" /> Tap to flip</p>
            </div>
          </div>

          <div className="backface-hidden rotate-y-180 absolute inset-0 rounded-[28px] border border-primary/25 bg-gradient-to-br from-primary/10 to-accent/10 p-8 shadow-[0_24px_50px_rgba(0,0,0,0.22)]">
            <div className="flex h-full flex-col justify-between">
              <div>
                <p className="metric-pill">Answer</p>
                <p className="mt-8 text-lg leading-8 text-textSecondary">{currentCard.answer}</p>
              </div>
              <p className="text-sm text-primary">Keep flipping until the answer feels automatic.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <div className="text-sm text-textMuted">Generated from your uploaded study material.</div>
        <div className="flex items-center gap-3">
          <Button variant="secondary" onClick={() => move(-1)} className="h-11 w-11 rounded-full p-0"><ChevronLeft className="h-5 w-5" /></Button>
          <Button variant="ghost" onClick={() => setIsFlipped((value) => !value)}>Flip card</Button>
          <Button variant="secondary" onClick={() => move(1)} className="h-11 w-11 rounded-full p-0"><ChevronRight className="h-5 w-5" /></Button>
        </div>
      </div>
    </div>
  );
}

