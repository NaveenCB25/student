import { Card } from './ui/Card';
import { AlignLeft, ListChecks } from 'lucide-react';

export function SummaryDisplay({ summary, bullets }) {
  if (!summary) return null;

  return (
    <div className="space-y-6">
      <Card className="rounded-[28px]">
        <div className="mb-6 flex items-center gap-3">
          <div className="rounded-2xl bg-primary/10 p-3 text-primary"><ListChecks className="h-5 w-5" /></div>
          <div>
            <h3 className="text-xl font-semibold text-white">Key takeaways</h3>
            <p className="text-sm text-textMuted">Fast points to revise before the full summary.</p>
          </div>
        </div>
        <div className="space-y-3">
          {bullets.map((bullet, index) => (
            <div key={index} className="flex gap-3 rounded-2xl border border-border bg-surface/55 p-4">
              <div className="mt-0.5 flex h-7 w-7 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">{index + 1}</div>
              <p className="text-sm leading-7 text-textSecondary">{bullet}</p>
            </div>
          ))}
        </div>
      </Card>

      <Card className="rounded-[28px]">
        <div className="mb-6 flex items-center gap-3">
          <div className="rounded-2xl bg-accent/10 p-3 text-violet-300"><AlignLeft className="h-5 w-5" /></div>
          <div>
            <h3 className="text-xl font-semibold text-white">Full summary</h3>
            <p className="text-sm text-textMuted">Compressed overview of the source material.</p>
          </div>
        </div>
        <p className="whitespace-pre-wrap text-sm leading-8 text-textSecondary">{summary}</p>
      </Card>
    </div>
  );
}

