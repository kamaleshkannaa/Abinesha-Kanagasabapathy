import { caseStudies } from "../data/resumeData";
import ProjectCard from "./ProjectCard";
import { SectionEyebrow } from "./AboutSection";

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="mx-auto max-w-content border-t border-line dark:border-line-dark px-5 py-16"
    >
      <SectionEyebrow index="03" label="Projects" />
      <h2 id="projects-heading" className="mt-3 font-display text-2xl font-semibold sm:text-3xl">
        Client engagements
      </h2>
      <p className="mt-3 max-w-2xl text-sm text-ink/70 dark:text-ink-dark/70">
        Six engagements, each one a regression suite or release shipped with measurable effort
        saved.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {caseStudies.map((study) => (
          <ProjectCard key={study.client} study={study} />
        ))}
      </div>
    </section>
  );
}
