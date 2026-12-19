import { AlertTriangle, ArrowUpRight } from 'lucide-react';
import type { GuideLink, GuideStage, Tutorial } from '@/content/features';

function OfficialLink({ link }: { link: GuideLink }) {
  return (
    <a
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1 text-sm font-semibold text-accent-700 underline-offset-2 hover:underline dark:text-accent-400"
    >
      {link.label} <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
    </a>
  );
}

/** A long guide split into numbered parts, with a jump list at the top. */
export function GuideStages({ stages }: { stages: GuideStage[] }) {
  return (
    <div className="space-y-6">
      <nav aria-label="Parts of this guide" className="card p-5">
        <ol className="space-y-2">
          {stages.map((stage, i) => (
            <li key={stage.title}>
              <a href={`#part-${i + 1}`} className="text-sm font-medium text-[rgb(var(--ink)_/_75%)] hover:text-accent-700 dark:hover:text-accent-400">
                {i + 1}. {stage.title}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      {stages.map((stage, i) => (
        <section key={stage.title} id={`part-${i + 1}`} className="card scroll-mt-20 p-5 sm:p-6">
          <h2 className="text-lg font-bold text-[rgb(var(--ink))]">
            {i + 1}. {stage.title}
          </h2>
          {stage.intro && <p className="mt-2 text-sm leading-relaxed text-[rgb(var(--ink)_/_65%)]">{stage.intro}</p>}
          <ol className="mt-4 list-decimal space-y-2.5 pl-5 marker:font-semibold marker:text-[rgb(var(--ink)_/_50%)]">
            {stage.steps.map((step) => (
              <li key={step} className="break-words pl-1 text-sm leading-relaxed text-[rgb(var(--ink)_/_80%)]">
                {step}
              </li>
            ))}
          </ol>
          {stage.note && (
            <p className="mt-4 flex items-start gap-2.5 rounded-xl bg-amber-50 p-4 text-sm leading-relaxed text-amber-900 dark:bg-amber-500/10 dark:text-amber-200">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{stage.note}</span>
            </p>
          )}
          {stage.links && (
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
              {stage.links.map((link) => (
                <OfficialLink key={link.href} link={link} />
              ))}
            </div>
          )}
        </section>
      ))}
    </div>
  );
}

export function GuideCosts({ costs }: { costs: NonNullable<Tutorial['costs']> }) {
  return (
    <section>
      <h2 className="text-lg font-bold text-[rgb(var(--ink))]">{costs.title}</h2>
      <dl className="card mt-4 divide-y divide-[rgb(var(--border))]">
        {costs.rows.map(([name, value]) => (
          <div key={name} className="grid gap-1 px-5 py-3 text-sm sm:grid-cols-[13rem_1fr] sm:gap-4">
            <dt className="font-medium text-[rgb(var(--ink))]">{name}</dt>
            <dd className="text-[rgb(var(--ink)_/_70%)]">{value}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-3 text-sm text-[rgb(var(--ink)_/_60%)]">
        Checked in December 2026. Prices can change. <OfficialLink link={costs.source} />
      </p>
    </section>
  );
}

export function GuideProblems({ problems }: { problems: NonNullable<Tutorial['problems']> }) {
  return (
    <section>
      <h2 className="text-lg font-bold text-[rgb(var(--ink))]">If something goes wrong</h2>
      <dl className="mt-4 space-y-5">
        {problems.map((item) => (
          <div key={item.question}>
            <dt className="text-sm font-semibold text-[rgb(var(--ink))]">{item.question}</dt>
            <dd className="mt-1 text-sm leading-relaxed text-[rgb(var(--ink)_/_70%)]">{item.answer}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
