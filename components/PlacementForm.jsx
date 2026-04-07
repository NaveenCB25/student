'use client';

import { useState } from 'react';
import { CheckCircle, XCircle, TrendingUp } from 'lucide-react';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
import toast from 'react-hot-toast';

export function PlacementForm() {
  const [formData, setFormData] = useState({
    cgpa: 7.0,
    projects: 1,
    internships: 0,
    leetcode: 50,
    mockInterviewScore: 5,
  });
  const [result, setResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const updateField = (name, value) => setFormData((prev) => ({ ...prev, [name]: value }));

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsLoading(true);
    setResult(null);

    try {
      const res = await fetch('/api/placement', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setResult(data);
    } catch (error) {
      toast.error(error.message || 'Prediction failed.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="grid gap-6 xl:grid-cols-[1fr_0.95fr]">
      <Card className="rounded-[28px] p-6 md:p-8">
        <p className="page-header-label">Profile input</p>
        <h2 className="mt-3 text-2xl font-semibold text-white">Enter your placement profile</h2>
        <form onSubmit={handleSubmit} className="mt-8 space-y-6">
          <div>
            <label className="neo-label">CGPA <span className="float-right font-mono text-primary">{formData.cgpa.toFixed(1)}</span></label>
            <input className="range-input" type="range" min="4" max="10" step="0.1" value={formData.cgpa} onChange={(e) => updateField('cgpa', Number(e.target.value))} />
          </div>
          <div>
            <label className="neo-label">Projects completed <span className="float-right font-mono text-primary">{formData.projects}</span></label>
            <input className="range-input" type="range" min="0" max="10" step="1" value={formData.projects} onChange={(e) => updateField('projects', Number(e.target.value))} />
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="neo-label">Internships</label>
              <input className="neo-input" type="number" min="0" max="5" value={formData.internships} onChange={(e) => updateField('internships', Number(e.target.value))} />
            </div>
            <div>
              <label className="neo-label">LeetCode problems</label>
              <input className="neo-input" type="number" min="0" max="2000" step="10" value={formData.leetcode} onChange={(e) => updateField('leetcode', Number(e.target.value))} />
            </div>
          </div>
          <div>
            <label className="neo-label">Mock interview score <span className="float-right font-mono text-primary">{formData.mockInterviewScore}/10</span></label>
            <input className="range-input" type="range" min="1" max="10" step="1" value={formData.mockInterviewScore} onChange={(e) => updateField('mockInterviewScore', Number(e.target.value))} />
          </div>
          <Button type="submit" isLoading={isLoading} className="w-full py-3">{isLoading ? 'Analyzing...' : 'Predict placement status'}</Button>
        </form>
      </Card>

      <Card className="rounded-[28px] p-6 md:p-8">
        {result ? (
          <div>
            <div className={`rounded-[24px] border p-6 text-center ${result.result === 'Placed' ? 'border-success/35 bg-success/10' : 'border-danger/35 bg-danger/10'}`}>
              {result.result === 'Placed' ? <CheckCircle className="mx-auto h-14 w-14 text-success" /> : <XCircle className="mx-auto h-14 w-14 text-danger" />}
              <h3 className={`mt-4 text-3xl font-bold ${result.result === 'Placed' ? 'text-success' : 'text-danger'}`}>{result.result}</h3>
              <p className="mt-2 text-sm text-textMuted">Confidence score</p>
              <p className="mt-2 text-5xl font-bold text-white">{result.confidence}%</p>
              <div className="mt-5 h-3 rounded-full bg-border">
                <div className={`h-3 rounded-full ${result.result === 'Placed' ? 'bg-gradient-to-r from-success to-primary' : 'bg-gradient-to-r from-danger to-warning'}`} style={{ width: `${result.confidence}%` }} />
              </div>
            </div>
            <div className="mt-6 rounded-[24px] border border-border bg-surface/50 p-5">
              <div className="mb-4 flex items-center gap-2 text-white"><TrendingUp className="h-5 w-5 text-primary" /> Improvement notes</div>
              <div className="space-y-3">
                {result.feedback.map((item, index) => (
                  <div key={index} className="rounded-2xl border border-border bg-bg/40 p-4 text-sm leading-7 text-textSecondary">{item}</div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="flex min-h-[420px] flex-col items-center justify-center rounded-[24px] border border-dashed border-border bg-surface/35 p-10 text-center">
            <p className="page-header-label">Awaiting analysis</p>
            <h3 className="mt-3 text-2xl font-semibold text-white">Your result will appear here</h3>
            <p className="mt-3 max-w-md text-sm leading-7 text-textMuted">Enter your profile on the left and we will calculate a confidence score plus practical recommendations.</p>
          </div>
        )}
      </Card>
    </div>
  );
}

