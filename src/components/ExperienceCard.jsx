/**
 * @param {{ project: import("../data/resumeData").ProjectEngagement }} props
 */
export default function ExperienceCard({ project }) {
  return (
    <details className="group rounded-xl border border-line dark:border-line-dark p-4 open:bg-brand-50/40 dark:open:bg-brand-700/10">
      <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-2">
        <div>
          <span className="font-medium">{project.client}</span>
          <span className="ml-2 font-mono text-xs text-ink/50 dark:text-ink-dark/50">
            {project.tools}
          </span>
        </div>
        <div className="flex items-center gap-2">
          {project.current && (
            <span className="rounded-full bg-pass-soft px-2 py-0.5 font-mono text-[11px] uppercase text-pass dark:bg-pass/20">
              Running
            </span>
          )}
          <span className="text-xs text-ink/60 dark:text-ink-dark/60">{project.duration}</span>
          <span className="text-ink/40 transition-transform group-open:rotate-180" aria-hidden="true">
            ⌄
          </span>
        </div>
      </summary>

      <ul className="mt-4 space-y-2 border-t border-line dark:border-line-dark pt-4 text-sm leading-relaxed text-ink/80 dark:text-ink-dark/80">
        {project.points.map((point, i) => (
          <li key={i} className="flex gap-2">
            <span className="mt-0.5 text-brand-500 dark:text-brand-300" aria-hidden="true">
              ›
            </span>
            {point}
          </li>
        ))}
      </ul>
    </details>
  );
}
