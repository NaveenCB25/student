'use client';

import { useEffect, useRef, useState } from 'react';
import { Bot, Send, Trash2, User } from 'lucide-react';
import { useAuth } from '@/lib/AuthContext';
import toast from 'react-hot-toast';

export function ChatWindow({ initialMessages = [] }) {
  const [messages, setMessages] = useState(initialMessages.length > 0 ? initialMessages : [{ role: 'assistant', content: 'Hello. I am your AI study buddy. Ask me anything from concept revision to interview prep.' }]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const endRef = useRef(null);
  const { user } = useAuth();

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSend = async (event) => {
    event?.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = { role: 'user', content: input.trim() };
    const nextMessages = [...messages, userMessage];
    setMessages(nextMessages);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: nextMessages, userId: user?.id }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error);
      setMessages((prev) => [...prev, data]);
    } catch (error) {
      toast.error('Failed to send message.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="section-card flex min-h-[70vh] flex-col rounded-[30px] p-0 overflow-hidden">
      <div className="flex items-center justify-between border-b border-border px-5 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-accent/35 to-primary/20 text-primary">
            <Bot className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-semibold text-white">Tutor AI</p>
            <p className="text-xs text-textMuted">Groq-backed chat through your server route</p>
          </div>
        </div>
        <button onClick={() => setMessages([{ role: 'assistant', content: 'Chat history cleared. What would you like to study next?' }])} className="rounded-xl border border-border bg-surface/70 p-2 text-textMuted transition hover:text-white">
          <Trash2 className="h-4 w-4" />
        </button>
      </div>

      <div className="chat-scroll flex-1 space-y-4 overflow-y-auto px-5 py-5">
        {messages.map((message, index) => {
          const isUser = message.role === 'user';
          return (
            <div key={`${message.role}-${index}`} className={`flex gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}>
              {!isUser ? <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary"><Bot className="h-4 w-4" /></div> : null}
              <div className={`max-w-[82%] rounded-[22px] px-4 py-3 text-sm leading-7 ${isUser ? 'border border-primary/20 bg-primary/10 text-white' : 'border border-border bg-surface/55 text-textSecondary'}`}>
                <div className="whitespace-pre-wrap">{message.content}</div>
              </div>
              {isUser ? <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-surface/70 text-textSecondary"><User className="h-4 w-4" /></div> : null}
            </div>
          );
        })}
        {isLoading ? (
          <div className="flex gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary"><Bot className="h-4 w-4" /></div>
            <div className="rounded-[22px] border border-border bg-surface/55 px-4 py-3 text-textMuted">Thinking...</div>
          </div>
        ) : null}
        <div ref={endRef} />
      </div>

      <form onSubmit={handleSend} className="border-t border-border px-5 py-4">
        <div className="flex gap-3">
          <input
            className="neo-input"
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask a concept, coding, or placement question..."
            disabled={isLoading}
          />
          <button type="submit" disabled={isLoading || !input.trim()} className="flex h-[54px] w-[54px] shrink-0 items-center justify-center rounded-2xl bg-gradient-to-r from-primary to-primary-hover text-bg shadow-[0_0_24px_rgba(0,229,255,0.22)] disabled:opacity-60">
            <Send className="h-5 w-5" />
          </button>
        </div>
      </form>
    </div>
  );
}

