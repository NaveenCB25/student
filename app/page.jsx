import Link from 'next/link';
import { FileText } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { brandMark as Sparkles, landingFeatures, landingHighlights } from '@/lib/frontend/siteData';

export default function LandingPage() {
  return (
    <div className="page-shell px-4 py-6 md:px-8 md:py-8">
      <div className="mx-auto max-w-7xl">
        <div className="glass-panel mb-6 flex items-center justify-between rounded-[28px] px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-primary-hover text-bg shadow-[0_0_24px_rgba(0,229,255,0.28)]">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.24em] text-white">Student AI Hub</p>
              <p className="text-xs uppercase tracking-[0.18em] text-textMuted">Connected study workspace</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/login"><Button variant="ghost">Sign in</Button></Link>
            <Link href="/signup"><Button>Start free</Button></Link>
          </div>
        </div>

        <section className="grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
          <div className="section-card mesh-highlight rounded-[32px] px-6 py-8 md:px-10 md:py-12">
            <p className="page-header-label">AI powered study cockpit</p>
            <h1 className="mt-4 max-w-3xl text-5xl font-bold leading-[0.95] tracking-[-0.05em] text-white md:text-7xl">
              A sharper student dashboard for notes, revision, and placement prep.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-textMuted md:text-lg">
              The interface matches your preview style and routes every AI action through secure backend endpoints, so API keys stay inside your environment file instead of the browser.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/dashboard"><Button className="px-6 py-3">Open dashboard</Button></Link>
              <Link href="/upload"><Button variant="secondary" className="px-6 py-3">Try PDF upload</Button></Link>
            </div>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              <Card className="mesh-highlight">
                <p className="metric-pill">Upload</p>
                <p className="mt-4 text-3xl font-bold text-white">PDF</p>
                <p className="mt-2 text-sm leading-6 text-textMuted">Extract text once and reuse it across summarizer, flashcards, and tutor chat.</p>
              </Card>
              <Card className="mesh-highlight">
                <p className="metric-pill">Tutor</p>
                <p className="mt-4 text-3xl font-bold text-white">24/7</p>
                <p className="mt-2 text-sm leading-6 text-textMuted">Ask for explanations, debugging help, concept breakdowns, or interview prep tips.</p>
              </Card>
              <Card className="mesh-highlight">
                <p className="metric-pill">Practice</p>
                <p className="mt-4 text-3xl font-bold text-white">5 tools</p>
                <p className="mt-2 text-sm leading-6 text-textMuted">One visual system across dashboard, upload, summaries, flashcards, chatbot, and placement.</p>
              </Card>
            </div>
          </div>

          <div className="grid gap-4">
            {landingHighlights.map(({ title, text, icon: Icon, cardClass, iconClass }) => (
              <Card key={title} className={`rounded-[28px] bg-gradient-to-br ${cardClass}`}>
                <div className="flex items-center gap-3">
                  <div className={`rounded-2xl p-3 ${iconClass}`}><Icon className="h-6 w-6" /></div>
                  <div>
                    <p className="text-lg font-semibold text-white">{title}</p>
                    <p className="text-sm text-textMuted">{text}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>

        <section className="mt-6 grid gap-4 md:grid-cols-3">
          {landingFeatures.map(({ title, text, icon: Icon, tone }) => (
            <Card key={title} hover className={`rounded-[28px] bg-gradient-to-br ${tone}`}>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-border bg-surface/80 text-primary">
                <Icon className="h-6 w-6" />
              </div>
              <h2 className="mt-5 text-xl font-semibold text-white">{title}</h2>
              <p className="mt-3 text-sm leading-7 text-textMuted">{text}</p>
            </Card>
          ))}
        </section>
      </div>
    </div>
  );
}
