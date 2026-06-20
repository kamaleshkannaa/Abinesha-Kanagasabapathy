export default function ProjectCard({ study }) {
  return (
    <article className="flex flex-col rounded-xl border border-line dark:border-line-dark p-5 transition-shadow hover:shadow-sm">
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-display text-base font-semibold">{study.client}</h3>
        <span className="whitespace-nowrap font-mono text-[11px] text-ink/50 dark:text-ink-dark/50">
          {study.duration}
        </span>
      </div>
      <p className="mt-1 text-xs text-brand-500 dark:text-brand-300">{study.role}</p>

      <p className="mt-4 flex items-start gap-2 text-sm leading-relaxed text-ink/80 dark:text-ink-dark/80">
        <span className="mt-0.5 text-pass" aria-hidden="true">
          ✓
        </span>
        {study.outcome}
      </p>

      <p className="mt-auto pt-4 font-mono text-xs text-ink/50 dark:text-ink-dark/50">
        {study.tools}
      </p>
    </article>
  );
}
