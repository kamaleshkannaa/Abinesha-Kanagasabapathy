import { skillGroups, strengths, summary } from "../data/resumeData";

export default function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="mx-auto max-w-content border-t border-line dark:border-line-dark px-5 py-16"
    >
      <SectionEyebrow index="01" label="About" />
      <h2 id="about-heading" className="mt-3 font-display text-2xl font-semibold sm:text-3xl">
        Professional Summary
      </h2>
      <p className="mt-5 max-w-3xl text-base leading-relaxed text-ink/80 dark:text-ink-dark/80">
        {summary}
      </p>

      <h3 className="mt-10 font-mono text-xs uppercase tracking-widest text-ink/50 dark:text-ink-dark/50">
        Core competencies
      </h3>
      <div className="mt-4 grid gap-5 sm:grid-cols-2">
        {skillGroups.map((group) => (
          <div key={group.category}>
            <p className="text-sm font-medium text-brand-500 dark:text-brand-300">
              {group.category}
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-line dark:border-line-dark px-2.5 py-1 font-mono text-xs text-ink/80 dark:text-ink-dark/80"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <h3 className="mt-10 font-mono text-xs uppercase tracking-widest text-ink/50 dark:text-ink-dark/50">
        Strengths
      </h3>
      <ul className="mt-3 space-y-1.5 text-sm text-ink/80 dark:text-ink-dark/80">
        {strengths.map((item) => (
          <li key={item} className="flex gap-2">
            <span className="text-pass" aria-hidden="true">
              ✓
            </span>
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Shared "eyebrow" label used by each top-level section, exported for reuse */
export function SectionEyebrow({ index, label }) {
  return (
    <p className="font-mono text-xs uppercase tracking-widest text-ink/50 dark:text-ink-dark/50">
      {index} / {label}
    </p>
  );
}
