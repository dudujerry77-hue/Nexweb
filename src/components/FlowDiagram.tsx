import { ArrowRight, ArrowDown } from 'lucide-react';
import type { FlowStep } from '@/content/features';

export function FlowDiagram({ caption, steps }: { caption: string; steps: FlowStep[] }) {
  return (
    <div className="card p-6 sm:p-8">
      <p className="text-xs font-semibold uppercase tracking-wide text-accent-700">{caption}</p>
      <div className="mt-5 flex flex-col items-stretch gap-2 sm:flex-row sm:items-center sm:gap-0">
        {steps.map((step, i) => (
          <div key={step.label} className="flex min-w-0 flex-1 flex-col items-center sm:flex-row">
            <div className="w-full rounded-xl border border-[rgb(var(--border))] bg-[rgb(var(--bg))] px-4 py-3.5 text-center">
              <p className="text-sm font-semibold text-[rgb(var(--ink))]">{step.label}</p>
              {step.detail && <p className="mt-1 text-xs leading-snug text-[rgb(var(--ink)_/_55%)]">{step.detail}</p>}
            </div>
            {i < steps.length - 1 && (
              <div className="flex shrink-0 items-center justify-center py-1 text-accent-500 sm:px-2 sm:py-0">
                <ArrowDown className="h-4 w-4 sm:hidden" aria-hidden="true" />
                <ArrowRight className="hidden h-4 w-4 sm:block" aria-hidden="true" />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
