import { achievements, certifications, education, personal } from "../data/resumeData";
import { SectionEyebrow } from "./AboutSection";

export default function SkillsEducationSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="mx-auto max-w-content border-t border-line dark:border-line-dark px-5 py-16"
    >
      <SectionEyebrow index="04" label="Skills & Education" />
      <h2 id="skills-heading" className="mt-3 font-display text-2xl font-semibold sm:text-3xl">
        Credentials
      </h2>

      <div className="mt-8 grid gap-10 sm:grid-cols-2">
        <div>
          <h3 className="font-mono text-xs uppercase tracking-widest text-ink/50 dark:text-ink-dark/50">
            Education
          </h3>
          <p className="mt-3 font-medium">{education.degree}</p>
          <p className="text-sm text-ink/70 dark:text-ink-dark/70">{education.institution}</p>
          <p className="text-xs text-ink/50 dark:text-ink-dark/50">{education.duration}</p>

          <h3 className="mt-8 font-mono text-xs uppercase tracking-widest text-ink/50 dark:text-ink-dark/50">
            Languages
          </h3>
          <p className="mt-3 text-sm text-ink/80 dark:text-ink-dark/80">
            {personal.languages.join(" · ")}
          </p>

          <h3 className="mt-8 font-mono text-xs uppercase tracking-widest text-ink/50 dark:text-ink-dark/50">
            Recognition
          </h3>
          <ul className="mt-3 space-y-1.5 text-sm text-ink/80 dark:text-ink-dark/80">
            {achievements.map((item) => (
              <li key={item} className="flex gap-2">
                <span className="text-amber" aria-hidden="true">
                  ★
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-mono text-xs uppercase tracking-widest text-ink/50 dark:text-ink-dark/50">
            Certifications
          </h3>
          <ul className="mt-3 space-y-2">
            {certifications.map((cert) => (
              <li
                key={cert}
                className="rounded-lg border border-line dark:border-line-dark px-3 py-2 text-sm"
              >
                {cert}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
