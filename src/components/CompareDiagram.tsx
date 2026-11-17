import { ArrowRight } from 'lucide-react';

const SITES = ['Website 1', 'Website 2', 'Website 3'];

export function CompareDiagram() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="card p-6">
        <p className="text-xs font-semibold uppercase tracking-wide text-[rgb(var(--ink)_/_40%)]">Without Dasenter</p>
        <div className="mt-5 space-y-3">
          {SITES.map((site, i) => (
            <div key={site} className="flex items-center gap-3">
              <div className="w-28 shrink-0 rounded-lg border border-[rgb(var(--border))] bg-[rgb(var(--bg))] px-3 py-2 text-center text-xs font-medium text-[rgb(var(--ink)_/_70%)]">
                {site}
              </div>
              <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[rgb(var(--ink)_/_30%)]" aria-hidden="true" />
              <div className="rounded-lg border border-dashed border-[rgb(var(--ink)_/_20%)] px-3 py-2 text-center text-xs font-medium text-[rgb(var(--ink)_/_50%)]">
                Dashboard {i + 1}
              </div>
            </div>
          ))}
        </div>
        <p className="mt-5 text-sm leading-relaxed text-[rgb(var(--ink)_/_55%)]">
          Every storefront has its own admin panel, its own order inbox, and its own idea of what&apos;s in stock. Nothing talks
          to anything else.
        </p>
      </div>

      <div className="card p-6 shadow-glow">
        <p className="text-xs font-semibold uppercase tracking-wide text-accent-600">With Dasenter</p>
        <div className="mt-5 flex items-center gap-4">
          <div className="flex flex-1 flex-col gap-2">
            {SITES.map((site) => (
              <div
                key={site}
                className="rounded-lg border border-[rgb(var(--border))] bg-[rgb(var(--bg))] px-3 py-2 text-center text-xs font-medium text-[rgb(var(--ink)_/_70%)]"
              >
                {site}
              </div>
            ))}
          </div>
          <ArrowRight className="h-5 w-5 shrink-0 text-accent-500" aria-hidden="true" />
          <div className="flex shrink-0 flex-col items-center justify-center rounded-xl bg-ink-950 px-5 py-6 text-center">
            <span className="text-sm font-bold text-white">Dasenter</span>
            <span className="mt-1 text-[11px] text-white/50">control center</span>
          </div>
        </div>
        <p className="mt-5 text-sm leading-relaxed text-[rgb(var(--ink)_/_55%)]">
          Every connected store’s orders, products, integrations, and monitoring data land in one place the storefront
          stays exactly where it is, Dasenter becomes the operational layer behind it.
        </p>
      </div>
    </div>
  );
}
